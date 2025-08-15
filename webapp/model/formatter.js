sap.ui.define([], function () {
    "use strict";

    return {
        productName: function (oProduct) {
            return oProduct ? oProduct.name : "";
        },
        productCategory: function (oProduct) {
            return oProduct ? oProduct.category : "";
        },
        productPrice: function (oProduct) {
            return oProduct ? oProduct.price + " PHP" : "";
        }
    };
});