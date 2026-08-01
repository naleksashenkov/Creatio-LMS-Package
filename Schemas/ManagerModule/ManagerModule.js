define("ManagerModule", [], function () {
	Ext.define("Terrasoft.configuration.ManagerModule", {
        alternateClassName: "Terrasoft.ManagerModule",
		
		refreshPage: function(){
			window.location.reload();
		},
	});
	
	return Terrasoft.ManagerModule;
});