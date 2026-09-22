package com.resolvenow.gateway.security;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;

import org.springframework.stereotype.Component;

import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;

import org.springframework.core.Ordered;

import org.springframework.web.server.ServerWebExchange;

import reactor.core.publisher.Mono;

@Component
public class JwtGlobalFilter
        implements GlobalFilter, Ordered {

    private final JwtService jwtService;

    public JwtGlobalFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    public Mono<Void> filter(
            ServerWebExchange exchange,
            GatewayFilterChain chain) {

        String path =
                exchange
                    .getRequest()
                    .getURI()
                    .getPath();


        // ==========================================
        // PUBLIC ENDPOINTS
        // ==========================================

        if (path.equals("/api/auth/signup")
                || path.equals("/api/auth/login")
                || path.equals("/actuator/health")) {

            return chain.filter(exchange);
        }


        // ==========================================
        // GET AUTHORIZATION HEADER
        // ==========================================

        String authHeader =
                exchange
                    .getRequest()
                    .getHeaders()
                    .getFirst(
                            HttpHeaders.AUTHORIZATION
                    );


        if (authHeader == null
                || !authHeader.startsWith("Bearer ")) {

            return unauthorized(exchange);
        }


        // ==========================================
        // EXTRACT TOKEN
        // ==========================================

        String token =
                authHeader.substring(7);


        // ==========================================
        // VALIDATE TOKEN
        // ==========================================

        if (!jwtService.isTokenValid(token)) {

            return unauthorized(exchange);
        }


        // ==========================================
        // TOKEN VALID
        // ==========================================

        return chain.filter(exchange);
    }


    private Mono<Void> unauthorized(
            ServerWebExchange exchange) {

        exchange
            .getResponse()
            .setStatusCode(
                    HttpStatus.UNAUTHORIZED
            );

        return exchange
                .getResponse()
                .setComplete();
    }


    @Override
    public int getOrder() {
        return -1;
    }
}