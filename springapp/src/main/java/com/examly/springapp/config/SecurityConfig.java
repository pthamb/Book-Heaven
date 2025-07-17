package com.examly.springapp.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import jakarta.servlet.Filter;

import org.springframework.http.HttpMethod;
import java.util.Arrays;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint;

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Autowired
    private UserDetailsService userDetailsService;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
           

            /*
             * Disable CSRF for stateless JWT authentication
             */
            .csrf(csrf -> csrf.disable())

            /*
             * Configure CORS
             */
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            

            /*
             * Configure authorization rules based on API endpoints
             */
            .authorizeHttpRequests(auth -> auth

                /* 
                 * Public endpoints - no authentication required
                */

                // 
                .requestMatchers("/api/register", "/api/login").permitAll()  
                // .requestMatchers("/api/login").permitAll() 
                
                /*
                 * GET endpoints for auto-evaluation (as per document requirements)
                 */
                
                .requestMatchers(HttpMethod.GET, "/api/books").permitAll()  
                .requestMatchers(HttpMethod.GET, "/api/feedback").permitAll()  
                .requestMatchers(HttpMethod.POST, "/api/books/**").permitAll()  

                /*
                 *  Admin-only endpoints
                 */

                .requestMatchers(HttpMethod.POST, "/api/books").hasRole("ADMIN")  
                .requestMatchers(HttpMethod.PUT, "/api/books/**").hasRole("ADMIN")  
                .requestMatchers(HttpMethod.DELETE, "/api/books/**").hasRole("ADMIN")  
                .requestMatchers(HttpMethod.GET, "/api/bookrentalrequest").hasRole("ADMIN") 
                .requestMatchers(HttpMethod.GET, "/api/user/**").hasRole("ADMIN") 
                .requestMatchers(HttpMethod.GET, "/api/user").hasRole("ADMIN") 
                .requestMatchers(HttpMethod.PUT, "/api/bookrentalrequest/**").hasRole("ADMIN") 
                
                
                
                /*
                 *User-specific endpoints
                 */

                .requestMatchers(HttpMethod.POST, "/api/bookrentalrequest").hasRole("USER") 
                .requestMatchers(HttpMethod.GET, "/api/bookrentalrequest/user/**").hasRole("USER") 
                .requestMatchers(HttpMethod.DELETE, "/api/bookrentalrequest/**").hasRole("USER") 
                .requestMatchers(HttpMethod.POST, "/api/feedback").hasRole("USER") 
                .requestMatchers(HttpMethod.GET, "/api/feedback/user/**").hasRole("USER") 
                .requestMatchers(HttpMethod.DELETE, "/api/feedback/**").hasAnyRole( "USER") 
                
                /*
                 * Admin and User accessible endpoints
                */
                .requestMatchers(HttpMethod.GET, "/api/bookrentalrequest/**").hasAnyRole("ADMIN", "USER") 
                .requestMatchers(HttpMethod.GET, "/api/feedback/**").hasAnyRole("ADMIN", "USER") 
                

                /*
                 * All other requests require authentication
                 */
                .anyRequest().authenticated()
            )
            

            /*
             * Configure exception handling
             */
            
            .exceptionHandling(ex -> ex.authenticationEntryPoint((AuthenticationEntryPoint) jwtAuthenticationEntryPoint))
            
            /*
             *  Set session management to stateless
            */
            
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            
            /*
             * Set authentication provider
            */
            .authenticationProvider(authenticationProvider())
            
            /*
             * Add JWT filter before UsernamePasswordAuthenticationFilter
             */
            .addFilterBefore((Filter) jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    } 

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOriginPatterns(Arrays.asList("*"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setAllowCredentials(true);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }

    @Bean
public WebMvcConfigurer corsConfigurer() {
    return new WebMvcConfigurer() {
        @Override
        public void addCorsMappings(CorsRegistry registry) {
            registry.addMapping("/**").allowedOrigins("https://ide-bcaaaeeebadfceedcdaacbaba.project.examly.io/proxy/8081/");
        }
    };
}

}
