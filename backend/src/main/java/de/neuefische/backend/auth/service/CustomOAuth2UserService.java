package de.neuefische.backend.auth.service;

import de.neuefische.backend.auth.model.AppUser;
import de.neuefische.backend.auth.repository.AppUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.user.DefaultOAuth2User;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    private final AppUserRepository appUserRepository;

    @Override
    public OAuth2User loadUser(OAuth2UserRequest userRequest) {
        OAuth2User oauthUser = super.loadUser(userRequest);

        AppUser appUser = appUserRepository.findById(oauthUser.getName())
                .orElseGet(() -> createAndSaveUser(oauthUser));

        return new DefaultOAuth2User(List.of(new SimpleGrantedAuthority("ROLE_" + appUser.role())), oauthUser.getAttributes(), "id");
    }

    private AppUser createAndSaveUser(OAuth2User oauthUser) {
        AppUser newUser = AppUser.builder()
                .id(oauthUser.getName())
                .role("USER")
                .username(oauthUser.getAttributes().get("login").toString())
                .avatarUrl(oauthUser.getAttributes().get("avatar_url").toString())
                .build();

        return appUserRepository.save(newUser);
    }
}