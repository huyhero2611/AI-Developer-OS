package com.example.crm.order;

import java.math.BigDecimal;

public record OrderResponse(Long id, Long customerId, int quantity, BigDecimal unitPrice, BigDecimal total) {
}
