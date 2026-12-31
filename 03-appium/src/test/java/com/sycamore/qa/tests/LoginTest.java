package com.sycamore.qa.tests;

import com.sycamore.qa.pages.CatalogPage;
import com.sycamore.qa.pages.LoginPage;
import com.sycamore.qa.pages.MenuPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class LoginTest extends BaseTest {

    @Test(dataProvider = "validUser")
    public void validLoginOpensProducts(String username, String password) {
        new MenuPage(driver).openLogin();
        new LoginPage(driver).login(username, password);

        Assert.assertTrue(new CatalogPage(driver).isShown(),
                "Products screen should appear after a valid login");
    }

    @Test(dataProvider = "wrongPassword")
    public void wrongPasswordShowsError(String username, String password) {
        new MenuPage(driver).openLogin();
        LoginPage login = new LoginPage(driver);
        login.login(username, password);

        Assert.assertEquals(login.errorMessage(),
                "Provided credentials do not match any user in this service.",
                "A wrong password should show the credentials error");
    }
}
