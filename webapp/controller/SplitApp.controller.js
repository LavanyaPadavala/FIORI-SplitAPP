sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("antericinfo.splitapp.splitapp.controller.SplitApp", {
        onInit: function () {

            // Load JSON Data
            const oModel = new JSONModel();
            oModel.loadData("../model/Orders.json",null,false);
            this.getView().setModel(oModel, "OrdersModel");

            // Once list is ready → auto-select first order
            this.byId("orderList").attachEventOnce("updateFinished", this._selectFirst, this);
        },
        onSearchCategory: function (oEvent) {
            const sQuery = oEvent.getParameter("newValue");
            const oList = this.byId("orderList");
            const oBinding = oList.getBinding("items");

            if (!sQuery) {
                oBinding.filter([]);
            } else {
                const oFilter = new Filter("Category", FilterOperator.Contains, sQuery);
                oBinding.filter([oFilter]);
            }

            // Update count
            this._updateOrderCount();

            // After search, show first matching item
            setTimeout(() => this._selectFirst(), 50);
        },

        _updateOrderCount: function () {
            const oList = this.byId("orderList");
            const iCount = oList.getBinding("items").getLength();
            this.byId("totalOrdersHeader").setNumber(iCount);
        },
     onSelect: function (oEvent) {
    const oSelectedItem = oEvent.getParameter("listItem");
    const sPath = oSelectedItem.getBindingContext("OrdersModel").getPath();

    // Bind complete detail page
    const oDetailPage = this.byId("detailPage");
    oDetailPage.bindElement({
        path: sPath,
        model: "OrdersModel"
    });

    // Update category header explicitly
    const sCategory = oSelectedItem.getBindingContext("OrdersModel").getProperty("Category");
    this.byId("categoryHeader").setTitle(sCategory);
},


        _selectFirst: function () {
            const oList = this.byId("orderList");

            // If user already selected something → do NOT override
            if (oList.getSelectedItem()) {
                this._updateOrderCount();
                return;
            }

            const aItems = oList.getItems();
            if (aItems.length > 0) {
                const oFirstItem = aItems[0];
                oList.setSelectedItem(oFirstItem);

                const sPath = oFirstItem.getBindingContext("OrdersModel").getPath();

                this.byId("detailPage").bindElement({
                    path: sPath,
                    model: "OrdersModel"
                });
            }

            this._updateOrderCount();
        }

    });
});
