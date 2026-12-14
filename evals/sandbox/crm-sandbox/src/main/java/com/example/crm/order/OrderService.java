package com.example.crm.order;

import com.example.crm.common.NotFoundException;
import com.example.crm.customer.Customer;
import com.example.crm.customer.CustomerRepository;
import java.math.BigDecimal;
import java.math.RoundingMode;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class OrderService {

    private static final int DISCOUNT_THRESHOLD = 10;
    private static final BigDecimal DISCOUNT_FACTOR = new BigDecimal("0.90");

    private final OrderRepository orderRepository;
    private final CustomerRepository customerRepository;

    public OrderService(OrderRepository orderRepository, CustomerRepository customerRepository) {
        this.orderRepository = orderRepository;
        this.customerRepository = customerRepository;
    }

    @Transactional
    public OrderResponse create(OrderRequest request) {
        Customer customer = customerRepository.findById(request.customerId())
                .orElseThrow(() -> new NotFoundException("Không tìm thấy khách hàng " + request.customerId()));
        BigDecimal total = calculateTotal(request.quantity(), request.unitPrice());
        Order saved = orderRepository.save(new Order(customer, request.quantity(), request.unitPrice(), total));
        return toResponse(saved);
    }

    public OrderResponse get(Long id) {
        return orderRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new NotFoundException("Không tìm thấy đơn hàng " + id));
    }

    public BigDecimal calculateTotal(int quantity, BigDecimal unitPrice) {
        BigDecimal gross = unitPrice.multiply(BigDecimal.valueOf(quantity));
        if (quantity >= DISCOUNT_THRESHOLD) {
            return gross.multiply(DISCOUNT_FACTOR).setScale(2, RoundingMode.HALF_UP);
        }
        return gross.setScale(2, RoundingMode.HALF_UP);
    }

    private OrderResponse toResponse(Order order) {
        return new OrderResponse(
                order.getId(),
                order.getCustomer().getId(),
                order.getQuantity(),
                order.getUnitPrice(),
                order.getTotal());
    }
}
