package de.neuefische.backend.auth.model;

import lombok.Builder;

@Builder
public record AppUser(
        String id,
        String username,
        String avatarUrl,
        String role
) {
}