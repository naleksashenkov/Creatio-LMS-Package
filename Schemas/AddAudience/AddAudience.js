define("AddAudience", [], function() {
	return {
		entitySchemaName: "",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"CourseAudienceDetail12219e3e": {
				"schemaName": "CourseAudienceDetail",
				"entitySchemaName": "CourseAudience",
				"filter": {
					"detailColumn": "Course",
					"masterColumn": "Course"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Course193fd5cc-a15b-4183-8d43-d8cd27bf325d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Course"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIME2b57cfd3-b988-4eb6-9d10-800542e3c97f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Date",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "merge",
				"name": "NewTab1",
				"values": {
					"order": 0
				}
			},
			{
				"operation": "insert",
				"name": "CourseAudienceDetail12219e3e",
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
