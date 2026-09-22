package com.resolvenow.gateway.security;

import java.nio.charset.StandardCharsets;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

        @Value("${app.jwt.secret}")
        private String secret;

        private SecretKey getSigningKey() {
                return Keys.hmacShaKeyFor(
                                secret.getBytes(StandardCharsets.UTF_8)
                );
        }

    public String generateToken(String username) {

        return Jwts.builder()
                .subject(username)
                                .signWith(getSigningKey())
                .compact();
    }

        public boolean isTokenValid(String token) {
                try {
                        Jwts.parser()
                                        .verifyWith(getSigningKey())
                                        .build()
                                        .parseSignedClaims(token);

                        return true;
                } catch (JwtException | IllegalArgumentException e) {
                        return false;
                }
        }
}