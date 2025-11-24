/*global QUnit*/

sap.ui.define([
	"antericinfo/splitapp/splitapp/controller/SplitApp.controller"
], function (Controller) {
	"use strict";

	QUnit.module("SplitApp Controller");

	QUnit.test("I should test the SplitApp controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
