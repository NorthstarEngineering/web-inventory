package com.apex.inventory.notification;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.oauth2.jwt.Jwt;

import java.sql.Timestamp;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class NotificationControllerTest {

    private Jwt jwtFor(UUID userId) {
        return Jwt.withTokenValue("tok")
                .header("alg", "RS256")
                .subject(userId.toString())
                .build();
    }

    @Test
    void list_returnsItemsAndUnreadCountForAuthenticatedUser() {
        NotificationRepository repo = mock(NotificationRepository.class);
        UUID userId = UUID.randomUUID();
        var item = new NotificationRepository.NotificationItem(
                UUID.randomUUID(), "LOW_STOCK", "Low stock", "Flour below min", "Flour", false, false, Timestamp.from(Instant.now()));
        when(repo.findForRecipient(userId)).thenReturn(List.of(item));
        when(repo.countUnreadForRecipient(userId)).thenReturn(1L);

        NotificationController controller = new NotificationController(repo);
        Map<String, Object> result = controller.list(jwtFor(userId));

        assertEquals(1L, result.get("unreadCount"));
        assertEquals(List.of(item), result.get("items"));
    }

    @Test
    void markRead_returnsNoContentWhenOwnedAndNotFoundWhenNotOwned() {
        NotificationRepository repo = mock(NotificationRepository.class);
        UUID userId = UUID.randomUUID();
        UUID notifId = UUID.randomUUID();
        when(repo.markRead(notifId, userId)).thenReturn(1);

        NotificationController controller = new NotificationController(repo);
        ResponseEntity<Void> ok = controller.markRead(notifId, jwtFor(userId));
        assertEquals(HttpStatus.NO_CONTENT, ok.getStatusCode());

        UUID otherId = UUID.randomUUID();
        when(repo.markRead(otherId, userId)).thenReturn(0);
        ResponseEntity<Void> notFound = controller.markRead(otherId, jwtFor(userId));
        assertEquals(HttpStatus.NOT_FOUND, notFound.getStatusCode());
    }

    @Test
    void markResolve_and_markAllRead_behaveCorrectly() {
        NotificationRepository repo = mock(NotificationRepository.class);
        UUID userId = UUID.randomUUID();
        UUID notifId = UUID.randomUUID();
        when(repo.markResolve(notifId, userId)).thenReturn(1);
        when(repo.markAllRead(userId)).thenReturn(3);

        NotificationController controller = new NotificationController(repo);
        assertEquals(HttpStatus.NO_CONTENT, controller.markResolve(notifId, jwtFor(userId)).getStatusCode());
        assertEquals(Map.of("updated", 3), controller.markAllRead(jwtFor(userId)));
    }
}
