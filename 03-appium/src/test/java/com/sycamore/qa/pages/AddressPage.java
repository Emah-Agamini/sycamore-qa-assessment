package com.sycamore.qa.pages;

import io.appium.java_client.android.AndroidDriver;

public class AddressPage extends BasePage {
    public AddressPage(AndroidDriver driver) {
        super(driver);
    }

    public void submit(String fullName, String line1, String city, String zip, String country) {
        type("Full Name* input field", fullName);
        type("Address Line 1* input field", line1);
        type("City* input field", city);
        type("Zip Code* input field", zip);
        type("Country* input field", country);
        tap("To Payment button");
    }
}
