package com.example.crm.order;

import static org.assertj.core.api.Assertions.assertThat;

import java.math.BigDecimal;
import org.junit.jupiter.api.Test;

class OrderServiceTest {

    private final OrderService service = new OrderService(null, null);

    @Test
    void noDiscountForSmallOrder() {
        assertThat(service.calculateTotal(1, new BigDecimal("100.00")))
                .isEqualByComparingTo("100.00");
    }

    @Test
    void appliesDiscountForLargeOrder() {
        assertThat(service.calculateTotal(20, new BigDecimal("100.00")))
                .isEqualByComparingTo("1800.00");
    }
}
