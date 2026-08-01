define("WatchVideoPage", [], function() {
	return {
		entitySchemaName: "",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{
			"WebPagedf662760-7017-4063-a546-60b50f850453": {
				"moduleId": "WebPagedf662760-7017-4063-a546-60b50f850453",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "WebPagedf662760-7017-4063-a546-60b50f850453",
							"recordId": "47d00d90-1ccd-4067-b726-2d59a2858a23",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			}
		}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "WebPagedf662760-7017-4063-a546-60b50f850453",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 25,
						"column": 0,
						"row": 0,
						"layoutName": "Header",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			}
		]/**SCHEMA_DIFF*/
	};
});
