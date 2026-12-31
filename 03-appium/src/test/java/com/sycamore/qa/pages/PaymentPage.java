package com.sycamore.qa.pages;

import io.appium.java_client.android.AndroidDriver;

public class PaymentPage extends BasePage {
    public PaymentPage(AndroidDriver driver) {
        super(driver);
    }

    public void submitWithoutCardDetails() {
        tap("Review Order button");
    }

    public String cardNumberError() {
        return messageIn("Card Number*-error-message");
    }
}
