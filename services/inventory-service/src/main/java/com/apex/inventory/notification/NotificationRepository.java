package com.apex.inventory.notification;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.sql.Timestamp;
import java.util.List;
import java.util.UUID;

@Repository
public class NotificationRepository {

    public record NotificationItem(
            UUID id,
            String eventType,
            String title,
            String message,
            String productName,
            boolean isRead,
            boolean isResolved,
            Timestamp createdAt
    ) {}

    private final JdbcTemplate jdbcTemplate;

    public NotificationRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<NotificationItem> findForRecipient(UUID recipientUserId) {
        return jdbcTemplate.query(
                """
                SELECT id, notification_type AS event_type, title, message, NULL::text AS product_name, is_read, is_resolved, created_at
                FROM notification.notifications
                WHERE recipient_user_id = ?
                ORDER BY created_at DESC
                LIMIT 100
                """,
                (rs, rowNum) -> new NotificationItem(
                        UUID.fromString(rs.getString("id")),
                        rs.getString("event_type"),
                        rs.getString("title"),
                        rs.getString("message"),
                        rs.getString("product_name"),
                        rs.getBoolean("is_read"),
                        rs.getBoolean("is_resolved"),
                        rs.getTimestamp("created_at")
                ),
                recipientUserId
        );
    }

    public long countUnreadForRecipient(UUID recipientUserId) {
        Long count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM notification.notifications WHERE recipient_user_id = ? AND is_read = false",
                Long.class,
                recipientUserId
        );
        return count == null ? 0L : count;
    }

    public int markRead(UUID id, UUID recipientUserId) {
        return jdbcTemplate.update(
                "UPDATE notification.notifications SET is_read = true, read_at = COALESCE(read_at, now()) WHERE id = ? AND recipient_user_id = ?",
                id, recipientUserId
        );
    }

    public int markResolve(UUID id, UUID recipientUserId) {
        return jdbcTemplate.update(
                "UPDATE notification.notifications SET is_resolved = true, resolved_at = COALESCE(resolved_at, now()) WHERE id = ? AND recipient_user_id = ?",
                id, recipientUserId
        );
    }

    public int markAllRead(UUID recipientUserId) {
        return jdbcTemplate.update(
                "UPDATE notification.notifications SET is_read = true, read_at = COALESCE(read_at, now()) WHERE recipient_user_id = ? AND is_read = false",
                recipientUserId
        );
    }
}
