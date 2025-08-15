sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("sapips.training.jsonbinding.controller.JSONBinding", {
        onInit() {
            var oData = {
                Eid    : "",
                Enabled: "",
                Address: {
                    Street : "",
                    City   : "",
                    Zip    : "",
                    Country: ""
                },
                SalesAmount: "",
                CurrencyCode:""
            };

            var oModel = new JSONModel(oData);

            this.getView().setModel(oModel, "MyModel");
        }
    });
});