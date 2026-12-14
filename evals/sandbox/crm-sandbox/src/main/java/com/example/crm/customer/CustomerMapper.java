package com.example.crm.customer;

import com.example.crm.common.TextUtils;

public final class CustomerMapper {

    private CustomerMapper() {
    }

    public static Customer toEntity(CustomerRequest request) {
        return new Customer(
                request.name().trim(),
                request.email().trim().toLowerCase(),
                TextUtils.trimToNull(request.phone()));
    }

    public static CustomerResponse toResponse(Customer customer) {
        return new CustomerResponse(
                customer.getId(),
                customer.getName(),
                customer.getEmail(),
                customer.getPhone());
    }
}
