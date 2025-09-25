package com.smartqueue.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // ปิด CSRF เพื่อให้ React/Frontend ส่ง POST/PUT ได้
            .authorizeHttpRequests(auth -> auth
                .anyRequest().permitAll() // อนุญาตทุก request โดยไม่ต้อง login
            )
            .formLogin(form -> form.disable()) // ปิดหน้า login form
            .httpBasic(basic -> basic.disable()); // ปิด Basic Auth
        return http.build();
    }
}
