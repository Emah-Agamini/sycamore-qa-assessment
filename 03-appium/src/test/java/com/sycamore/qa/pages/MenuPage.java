package com.sycamore.qa.pages;

import io.appium.java_client.android.AndroidDriver;

public class MenuPage extends BasePage {
    public MenuPage(AndroidDriver driver) {
        super(driver);
    }

    public void openLogin() {
        tap("open menu");
        tap("menu item log in");
    }
}
