package com.sycamore.qa.tests;

import com.sycamore.qa.config.Config;
import com.sycamore.qa.pages.AddressPage;
import com.sycamore.qa.pages.CartPage;
import com.sycamore.qa.pages.CatalogPage;
import com.sycamore.qa.pages.LoginPage;
import com.sycamore.qa.pages.PaymentPage;
import com.sycamore.qa.pages.ProductPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class CheckoutTest extends BaseTest {

    @Test(dataProvider = "validUser")
    public void emptyCardShowsValidation(String username, String password) {
        new CatalogPage(driver).openFirstProduct();
        ProductPage product = new ProductPage(driver);
        product.addToCart();
        product.openCart();
        new CartPage(driver).proceedToCheckout();
        // Checkout asks a logged-out user to log in first.
        new LoginPage(driver).login(username, password);
        new AddressPage(driver).submit(
                Config.get("address.fullName"), Config.get("address.line1"),
                Config.get("address.city"), Config.get("address.zip"),
                Config.get("address.country"));

        PaymentPage payment = new PaymentPage(driver);
        payment.submitWithoutCardDetails();

        Assert.assertEquals(payment.cardNumberError(), "Value looks invalid.",
                "An empty card number should show a validation error");
    }
}
