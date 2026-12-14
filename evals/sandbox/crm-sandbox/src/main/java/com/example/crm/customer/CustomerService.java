package com.example.crm.customer;

import com.example.crm.common.ConflictException;
import com.example.crm.common.NotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    @Transactional
    public CustomerResponse create(CustomerRequest request) {
        Customer customer = CustomerMapper.toEntity(request);
        if (customerRepository.existsByEmail(customer.getEmail())) {
            throw new ConflictException("Email đã tồn tại: " + customer.getEmail());
        }
        return CustomerMapper.toResponse(customerRepository.save(customer));
    }

    public CustomerResponse get(Long id) {
        return customerRepository.findById(id)
                .map(CustomerMapper::toResponse)
                .orElseThrow(() -> new NotFoundException("Không tìm thấy khách hàng " + id));
    }

    public Page<CustomerResponse> list(Pageable pageable) {
        return customerRepository.findAll(pageable).map(CustomerMapper::toResponse);
    }
}
