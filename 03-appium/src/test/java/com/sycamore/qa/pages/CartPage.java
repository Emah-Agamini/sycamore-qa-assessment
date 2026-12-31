package com.sycamore.qa.pages;

import io.appium.java_client.android.AndroidDriver;

public class CartPage extends BasePage {
    public CartPage(AndroidDriver driver) {
        super(driver);
    }

    public void proceedToCheckout() {
        tap("Proceed To Checkout button");
    }
}
