package com.pms.dto.response;

import com.pms.enums.UserRole;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class UserResponse {
    private Long id;
    private String fullName;
    private String email;
    private UserRole role;
    private String department;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}