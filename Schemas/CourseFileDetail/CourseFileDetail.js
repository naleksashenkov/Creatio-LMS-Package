define("CourseFileDetail", ["css!CourseFileDetailStyles"], function() {
	return {
		entitySchemaName: "CourseFile",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		messages: {},
		methods: {
			initParentEntity: function () {
				this.parentEntity = {};
				const parentSchemaName = "FilesDetailV2";
				const masterRecordId = this.get("MasterRecordId");
				this.parentEntity.EntityName = parentSchemaName;
				this.parentEntity.RecordId = masterRecordId;
			}
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
	};
});
	