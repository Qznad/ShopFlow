package com.example.shopflow.service;

import com.example.shopflow.dto.AddressDTO;
import com.example.shopflow.dto.AddressRequest;
import com.example.shopflow.entity.Address;
import com.example.shopflow.entity.User;
import com.example.shopflow.repository.AddressRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AddressService {

    private final AddressRepository addressRepository;

    public List<AddressDTO> getUserAddresses(User user) {
        return addressRepository.findByUserId(user.getId()).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public AddressDTO createAddress(User user, AddressRequest request) {
        Address address = new Address();
        address.setUser(user);
        updateAddressFields(address, request);
        return mapToDTO(addressRepository.save(address));
    }

    @Transactional
    public AddressDTO updateAddress(User user, Long addressId, AddressRequest request) {
        Address address = addressRepository.findByIdAndUserId(addressId, user.getId())
                .orElseThrow(() -> new RuntimeException("Address not found"));
        updateAddressFields(address, request);
        return mapToDTO(addressRepository.save(address));
    }

    @Transactional
    public void deleteAddress(User user, Long addressId) {
        Address address = addressRepository.findByIdAndUserId(addressId, user.getId())
                .orElseThrow(() -> new RuntimeException("Address not found"));
        addressRepository.delete(address);
    }

    private void updateAddressFields(Address address, AddressRequest request) {
        address.setRue(request.getRue());
        address.setVille(request.getVille());
        address.setCodePostal(request.getCodePostal());
        address.setPays(request.getPays());

        boolean shouldBePrimary = Boolean.TRUE.equals(request.getPrincipal());
        if (shouldBePrimary && address.getUser() != null) {
            addressRepository.findByUserId(address.getUser().getId()).forEach(existing -> existing.setPrincipal(false));
        }
        address.setPrincipal(shouldBePrimary);
    }

    private AddressDTO mapToDTO(Address address) {
        AddressDTO dto = new AddressDTO();
        dto.setId(address.getId());
        dto.setRue(address.getRue());
        dto.setVille(address.getVille());
        dto.setCodePostal(address.getCodePostal());
        dto.setPays(address.getPays());
        dto.setPrincipal(address.getPrincipal());
        return dto;
    }
}
