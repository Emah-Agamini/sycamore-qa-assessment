package com.sycamore.qa.pages;

import io.appium.java_client.android.AndroidDriver;

public class ProductPage extends BasePage {
    public ProductPage(AndroidDriver driver) {
        super(driver);
    }

    public void addToCart() {
        tap("Add To Cart button");
    }

    public void openCart() {
        tap("cart badge");
    }
}
