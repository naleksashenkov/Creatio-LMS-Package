define("Question", [], function() {
	return {
		entitySchemaName: "",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"TestQuestionDetail8a16be8d": {
				"schemaName": "TestQuestionDetail",
				"entitySchemaName": "TestQuestion",
				"filter": {
					"detailColumn": "Test",
					"masterColumn": "Test"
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
				"name": "TestQuestionDetail8a16be8d",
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
