package com.resolvenow.auth.config;

import com.resolvenow.auth.entity.User;
import com.resolvenow.auth.repo.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminDataInitializer {

    @Bean
    CommandLineRunner seedAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.admin.email:admin@resolvenow.com}") String email,
            @Value("${app.admin.password:admin123}") String password,
            @Value("${app.admin.name:ResolveNow Admin}") String name,
            @Value("${app.admin.enabled:true}") boolean enabled) {

        return args -> {
            if (!enabled) {
                return;
            }

            String normalizedEmail = email.trim().toLowerCase();
            User admin = userRepository
                    .findByEmail(normalizedEmail)
                    .orElseGet(User::new);

            if (admin.getId() == null) {
                admin.setEmail(normalizedEmail);
                admin.setPassword(passwordEncoder.encode(password));
            }

            admin.setName(name.trim());
            admin.setRole("ADMIN");
            userRepository.save(admin);
        };
    }
}
