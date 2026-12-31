package com.sycamore.qa.pages;

import io.appium.java_client.android.AndroidDriver;

public class LoginPage extends BasePage {
    public LoginPage(AndroidDriver driver) {
        super(driver);
    }

    public void login(String username, String password) {
        type("Username input field", username);
        type("Password input field", password);
        tap("Login button");
    }

    public String errorMessage() {
        return messageIn("generic-error-message");
    }
}
