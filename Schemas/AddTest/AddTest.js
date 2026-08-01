define("AddTest", [], function() {
	return {
		entitySchemaName: "",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"TestAnswersDetail1021053f": {
				"schemaName": "TestAnswersDetail",
				"entitySchemaName": "TestAnswers",
				"filter": {
					"detailColumn": "Test",
					"masterColumn": "Tests"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "merge",
				"name": "NewTab1",
				"values": {
					"order": 0
				}
			},
			{
				"operation": "insert",
				"name": "TestAnswersDetail1021053f",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "NewTab1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "remove",
				"name": "NewTab1Group1"
			},
			{
				"operation": "remove",
				"name": "NewTab1GridLayout1"
			}
		]/**SCHEMA_DIFF*/
	};
});
