package com.convergence.customer_management.model;

import jakarta.persistence.*;
import java.util.Date;
import java.util.List;
import java.util.ArrayList;

@Entity
@Table(name = "customers")
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    
    @Temporal(TemporalType.DATE)
    private Date dob;
    
    @Column(unique = true)
    private String nic;

    @ManyToOne
    @JoinColumn(name = "parent_customer_id")
    private Customer parentCustomer; 

    @ElementCollection
    @CollectionTable(name = "customer_mobiles", joinColumns = @JoinColumn(name = "customer_id"))
    @Column(name = "mobile_number")
    private List<String> mobileNumbers = new ArrayList<>(); // Multiple mobile numbers
    
    @ElementCollection
    @CollectionTable(name = "customer_addresses", joinColumns = @JoinColumn(name = "customer_id"))
    private List<Address> addresses = new ArrayList<>(); // Multiple addresses

    @Embeddable
    public static class Address {
        private String addressLine1; 
        private String addressLine2; 
        private Integer cityId; 
        private Integer countryId; 

        // Getters and Setters
        public String getAddressLine1() { return addressLine1; }
        public void setAddressLine1(String addressLine1) { this.addressLine1 = addressLine1; }
        public String getAddressLine2() { return addressLine2; }
        public void setAddressLine2(String addressLine2) { this.addressLine2 = addressLine2; }
        public Integer getCityId() { return cityId; }
        public void setCityId(Integer cityId) { this.cityId = cityId; }
        public Integer getCountryId() { return countryId; }
        public void setCountryId(Integer countryId) { this.countryId = countryId; }
    }

    // Standard Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Date getDob() { return dob; }
    public void setDob(Date dob) { this.dob = dob; }
    public String getNic() { return nic; }
    public void setNic(String nic) { this.nic = nic; }
    public Customer getParentCustomer() { return parentCustomer; }
    public void setParentCustomer(Customer parentCustomer) { this.parentCustomer = parentCustomer; }
    public List<String> getMobileNumbers() { return mobileNumbers; }
    public void setMobileNumbers(List<String> mobileNumbers) { this.mobileNumbers = mobileNumbers; }
    public List<Address> getAddresses() { return addresses; }
    public void setAddresses(List<Address> addresses) { this.addresses = addresses; }

    public Customer() {}
}