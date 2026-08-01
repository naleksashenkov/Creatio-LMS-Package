define("MyCourses_FormPage", /**SCHEMA_DEPS*/["@creatio/sdk", "ActionDashboardComponent"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(sdk)/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "SaveButton",
				"values": {
					"color": "primary",
					"caption": "#ResourceString(SaveButton_caption)#",
					"iconPosition": "only-text"
				}
			},
			{
				"operation": "merge",
				"name": "CancelButton",
				"values": {
					"caption": "#ResourceString(CancelButton_caption)#",
					"color": "primary",
					"iconPosition": "only-text"
				}
			},
			{
				"operation": "merge",
				"name": "CardContentWrapper",
				"values": {
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": "large"
					},
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				}
			},
			{
				"operation": "remove",
				"name": "LeftModulesContainer"
			},
			{
				"operation": "remove",
				"name": "LeftAreaProfileContainer"
			},
			{
				"operation": "remove",
				"name": "LeftAreaContainer"
			},
			{
				"operation": "remove",
				"name": "CardContentContainer"
			},
			{
				"operation": "remove",
				"name": "ControlGroupContainer"
			},
			{
				"operation": "insert",
				"name": "Button_ugh0e6y",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_ugh0e6y_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "ProcessMVPCourseTest",
							"processRunType": "RegardlessOfThePage"
						}
					},
					"iconPosition": "left-icon",
					"icon": "process-button-icon"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "GridContainer_7iovgfj",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "none",
						"rowGap": "large"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "CardContentWrapper",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeftAreaProfileContainer",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": "none",
						"rowGap": "medium"
					},
					"padding": {
						"top": "medium",
						"right": "medium",
						"bottom": "medium",
						"left": "medium"
					},
					"color": "#0090E9",
					"borderRadius": "large",
					"items": [],
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 2
					}
				},
				"parentName": "GridContainer_7iovgfj",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_2hf3i5x",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_2hf3i5x_title)#",
					"toggleType": "material",
					"togglePosition": "after",
					"expanded": true,
					"labelColor": "#004fd6",
					"fullWidthHeader": true,
					"titleWidth": "90"
				},
				"parentName": "LeftAreaProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsGridContainer_32b54f3b-8a74-4b06-5fbe-da2e5c217a3d",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"styles": {
						"overflow-x": "hidden"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"gap": {
						"columnGap": "none",
						"rowGap": "none"
					}
				},
				"parentName": "ExpansionPanel_2hf3i5x",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Input_xtfepmp",
				"values": {
					"type": "crt.Input",
					"label": "#ResourceString(Input_xtfepmp_label)#",
					"control": "$CourseName",
					"placeholder": "",
					"readonly": true,
					"multiline": false,
					"labelPosition": "above"
				},
				"parentName": "ExpansionPanel_2hf3i5x",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComboBox_1z2lkhr",
				"values": {
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_q7xxgl9",
					"label": "#ResourceString(ComboBox_1z2lkhr_label)#",
					"labelPosition": "above",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"placeholder": "",
					"readonly": true
				},
				"parentName": "ExpansionPanel_2hf3i5x",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ComboBox_yzpuws9",
				"values": {
					"type": "crt.ComboBox",
					"label": "#ResourceString(ComboBox_yzpuws9_label)#",
					"ariaLabel": "#ResourceString(ComboBox_yzpuws9_ariaLabel)#",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "above",
					"readonly": true,
					"loading": false,
					"control": "$CourseType",
					"placeholder": ""
				},
				"parentName": "ExpansionPanel_2hf3i5x",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ComboBox_0ahvdqq",
				"values": {
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_grs7ctl",
					"label": "$Resources.Strings.LookupAttribute_grs7ctl",
					"labelPosition": "above",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"readonly": false,
					"placeholder": ""
				},
				"parentName": "ExpansionPanel_2hf3i5x",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DateTimePicker_adutga0",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DateTimePicker",
					"pickerType": "date",
					"control": "$DateTimeAttribute_a4k08t1",
					"label": "$Resources.Strings.DateTimeAttribute_a4k08t1",
					"labelPosition": "above",
					"readonly": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanel_2hf3i5x",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "DateTimePicker_v0g1pbl",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DateTimePicker",
					"pickerType": "date",
					"control": "$DateTimeAttribute_nscjiwu",
					"label": "$Resources.Strings.DateTimeAttribute_nscjiwu",
					"labelPosition": "above",
					"readonly": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanel_2hf3i5x",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LeftAreaContainer",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": "none",
						"rowGap": "medium"
					},
					"padding": {
						"top": "medium",
						"right": "medium",
						"bottom": "large",
						"left": "medium"
					},
					"color": "#0090E9",
					"borderRadius": "large",
					"items": [],
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 1,
						"rowSpan": 1
					}
				},
				"parentName": "GridContainer_7iovgfj",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_coky4n5",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 6
					},
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_coky4n5_title)#",
					"toggleType": "material",
					"togglePosition": "after",
					"expanded": true,
					"labelColor": "#004fd6",
					"fullWidthHeader": true,
					"titleWidth": "90"
				},
				"parentName": "LeftAreaContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsGridContainer_c74e08c7-b49c-19ca-2e24-03f998f65e57",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_coky4n5",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsInnerFlexContainer_5486e111-2fc6-c8fd-ff53-06478f87200d",
				"values": {
					"type": "crt.FlexContainer",
					"direction": "row",
					"items": [],
					"layoutConfig": {
						"colSpan": 1,
						"column": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "ExpansionPanelToolsGridContainer_c74e08c7-b49c-19ca-2e24-03f998f65e57",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_e408cf27-3e10-17ac-4db4-fb29c6ffa2f7",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": 24,
						"rowGap": "none"
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "medium",
						"left": "none"
					}
				},
				"parentName": "ExpansionPanel_coky4n5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NumberInput_ousx9q7",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"control": "$NumberAttribute_l6y31of",
					"label": "$Resources.Strings.NumberAttribute_l6y31of",
					"labelPosition": "above",
					"readonly": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_e408cf27-3e10-17ac-4db4-fb29c6ffa2f7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NumberInput_gwxzoaq",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"control": "$NumberAttribute_9xlx0cj",
					"label": "$Resources.Strings.NumberAttribute_9xlx0cj",
					"labelPosition": "above",
					"readonly": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_e408cf27-3e10-17ac-4db4-fb29c6ffa2f7",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NumberInput_ad8i6oj",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"control": "$NumberAttribute_8ixnv8b",
					"label": "$Resources.Strings.NumberAttribute_8ixnv8b",
					"labelPosition": "above",
					"readonly": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_e408cf27-3e10-17ac-4db4-fb29c6ffa2f7",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "NumberInput_2qnjani",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 4,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"control": "$NumberAttribute_877l0bs",
					"label": "$Resources.Strings.NumberAttribute_877l0bs",
					"labelPosition": "above",
					"readonly": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_e408cf27-3e10-17ac-4db4-fb29c6ffa2f7",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "GridContainer_r1fl26f",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 4,
						"colSpan": 1,
						"rowSpan": 3
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "none",
						"rowGap": "large"
					},
					"items": [],
					"padding": {
						"top": "small",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#03A8F4",
					"borderRadius": "large"
				},
				"parentName": "GridContainer_7iovgfj",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_ense0yi",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_ense0yi_title)#",
					"toggleType": "material",
					"togglePosition": "after",
					"expanded": true,
					"labelColor": "#004fd6",
					"fullWidthHeader": true,
					"titleWidth": "90"
				},
				"parentName": "GridContainer_r1fl26f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsGridContainer_aa958f26-2e4f-9ac6-f40a-82bb503c348c",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_ense0yi",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsInnerFlexContainer_8008588e-ded9-4381-0ef0-e042f3780271",
				"values": {
					"type": "crt.FlexContainer",
					"direction": "row",
					"items": [],
					"layoutConfig": {
						"colSpan": 1,
						"column": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "ExpansionPanelToolsGridContainer_aa958f26-2e4f-9ac6-f40a-82bb503c348c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_10d1ccde-c093-a71f-7178-ebde6da01d59",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": 24,
						"rowGap": "none"
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "ExpansionPanel_ense0yi",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_lmqalsc",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DataGrid",
					"items": "$DataGrid_lmqalsc",
					"primaryColumnName": "DataGrid_lmqalscDS_Id",
					"columns": [
						{
							"id": "833acab6-8883-ae7e-5357-4fa462af7fe0",
							"code": "DataGrid_lmqalscDS_Module",
							"caption": "#ResourceString(DataGrid_lmqalscDS_Module)#",
							"dataValueType": 10,
							"width": 184
						}
					]
				},
				"parentName": "ExpansionPanelGridContainer_10d1ccde-c093-a71f-7178-ebde6da01d59",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_x1yd30r",
				"values": {
					"layoutConfig": {
						"column": 3,
						"row": 1,
						"colSpan": 3,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "medium"
					},
					"items": [],
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "TRANSPARENT",
					"borderRadius": "none"
				},
				"parentName": "CardContentWrapper",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_rbjf8kf",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "large"
					},
					"items": [],
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "TRANSPARENT",
					"borderRadius": "none"
				},
				"parentName": "GridContainer_x1yd30r",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActionDashboard_uq9rtkq",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ActionDashboard",
					"allowedActions": [
						"Call",
						"Email",
						"Feed",
						"Task"
					],
					"title": "#ResourceString(ActionDashboard_uq9rtkq_title)#"
				},
				"parentName": "GridContainer_rbjf8kf",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_kcee9m0",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"padding": {
						"top": "small",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#0090E9",
					"borderRadius": "medium"
				},
				"parentName": "GridContainer_rbjf8kf",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Label_x0ijho9",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_x0ijho9_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center",
					"control": "$CurrentModuleName"
				},
				"parentName": "GridContainer_kcee9m0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_eeaj7d9",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "medium"
					},
					"items": [],
					"padding": {
						"top": "small",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#0090E9",
					"borderRadius": "large"
				},
				"parentName": "GridContainer_kcee9m0",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_xfhldsp",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "none",
						"rowGap": "none"
					},
					"items": [],
					"padding": {
						"top": "none",
						"right": "medium",
						"bottom": "medium",
						"left": "medium"
					},
					"color": "primary",
					"borderRadius": "large"
				},
				"parentName": "GridContainer_eeaj7d9",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComboBox_77eg0lm",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "#ResourceString(ComboBox_77eg0lm_label)#",
					"ariaLabel": "#ResourceString(ComboBox_77eg0lm_ariaLabel)#",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "auto",
					"placeholder": "",
					"readonly": false,
					"loading": false,
					"control": "$LookupAttribute_ndm0yo2"
				},
				"parentName": "GridContainer_xfhldsp",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FlexContainer_4shizf1",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.FlexContainer",
					"direction": "row",
					"items": [],
					"color": "#0090E9",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"justifyContent": "center",
					"gap": "large"
				},
				"parentName": "GridContainer_eeaj7d9",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Button_97sz8qd",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_97sz8qd_caption)#",
					"color": "accent",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "FlexContainer_4shizf1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Button_m3h9ang",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_m3h9ang_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "FlexContainer_4shizf1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Button_ejx7zc9",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_ejx7zc9_caption)#",
					"color": "warn",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "FlexContainer_4shizf1",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_a370ucs",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_a370ucs_title)#",
					"toggleType": "material",
					"togglePosition": "after",
					"expanded": true,
					"labelColor": "#004fd6",
					"fullWidthHeader": true,
					"titleWidth": "90"
				},
				"parentName": "GridContainer_eeaj7d9",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsGridContainer_b6c5deff-f1ac-e7ee-e2b3-7036a7601a89",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"styles": {
						"overflow-x": "hidden"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"gap": {
						"columnGap": "none",
						"rowGap": "none"
					}
				},
				"parentName": "ExpansionPanel_a370ucs",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_f662c512-efc6-9553-be22-c11f0b0ecd02",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": 24,
						"rowGap": "none"
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "ExpansionPanel_a370ucs",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Slider_i3xjc8o",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Slider",
					"color": "accent",
					"value": 70,
					"minValue": 0,
					"maxValue": 100,
					"step": 1,
					"label": "#ResourceString(Slider_i3xjc8o_label)#",
					"labelPosition": null,
					"placeholder": "",
					"disabled": false
				},
				"parentName": "ExpansionPanelGridContainer_f662c512-efc6-9553-be22-c11f0b0ecd02",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_l9qnpxn",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "none",
						"rowGap": "none"
					},
					"items": [],
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "TRANSPARENT",
					"borderRadius": "none"
				},
				"parentName": "GridContainer_x1yd30r",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_9wm2ova",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"padding": {
						"top": "medium",
						"right": "none",
						"bottom": "medium",
						"left": "none"
					},
					"color": "#0090E9",
					"borderRadius": "medium"
				},
				"parentName": "GridContainer_l9qnpxn",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Label_8h7vl54",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_8h7vl54_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_9wm2ova",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_dd4l371",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "TRANSPARENT",
					"borderRadius": "none"
				},
				"parentName": "GridContainer_9wm2ova",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_88x2f0h",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_dd4l371",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_hk70rj2",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 2,
						"rowSpan": 2
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_88x2f0h",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Label_fm0xuj2",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_fm0xuj2_caption)#",
					"labelType": "subheading-2",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_hk70rj2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_zybzdb7",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 2
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "large",
						"bottom": "none",
						"left": "large"
					}
				},
				"parentName": "GridContainer_hk70rj2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_8yhpiw5",
				"values": {
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_8yhpiw5_title)#",
						"data": {
							"providing": {
								"schemaName": "MyCourseModule",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 3,
											"aggregationEvalType": 0,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "SpentTime"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "MyCourseModule"
									}
								},
								"sectionBindingColumn": {
									"path": "MyCourse"
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ",",
								"thousandSeparator": " "
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "MyCourses",
							"attributes": {
								"CourseName": {
									"path": "Course.Name",
									"type": "ForwardReference"
								},
								"CourseTypeName": {
									"path": "Course.Type.Name",
									"type": "ForwardReference"
								},
								"ContactName": {
									"path": "Contact.Name",
									"type": "ForwardReference"
								},
								"CourseType": {
									"path": "Course.Type",
									"type": "ForwardReference"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_8yhpiw5_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "celestial-blue"
						},
						"theme": "full-fill"
					},
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "GridContainer_zybzdb7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_7y4udr6",
				"values": {
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_7y4udr6_title)#",
						"data": {
							"providing": {
								"schemaName": "MyCourseModule",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"09cc1848-2d67-4cf4-b082-f98fd40c6a9c": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "IsModulePassed"
												},
												"isAggregative": false,
												"dataValueType": 12,
												"rightExpression": {
													"expressionType": 2,
													"parameter": {
														"dataValueType": 12,
														"value": true
													}
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "MyCourseModule"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ",",
								"thousandSeparator": " "
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "MyCourses",
							"attributes": {
								"CourseName": {
									"path": "Course.Name",
									"type": "ForwardReference"
								},
								"CourseTypeName": {
									"path": "Course.Type.Name",
									"type": "ForwardReference"
								},
								"ContactName": {
									"path": "Contact.Name",
									"type": "ForwardReference"
								},
								"CourseType": {
									"path": "Course.Type",
									"type": "ForwardReference"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_7y4udr6_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "celestial-blue"
						},
						"theme": "full-fill"
					},
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "GridContainer_zybzdb7",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_907c3ds",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 2
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_88x2f0h",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Label_cyunwvl",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_cyunwvl_caption)#",
					"labelType": "subheading-2",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_907c3ds",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_orrdo2x",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "large",
						"bottom": "none",
						"left": "large"
					}
				},
				"parentName": "GridContainer_907c3ds",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_veb7uee",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_veb7uee_title)#",
						"data": {
							"providing": {
								"schemaName": "MyCourseModule",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"72268765-e10c-432a-bad9-27afe7490ea6": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "IsModulePassed"
												},
												"isAggregative": false,
												"dataValueType": 12,
												"rightExpression": {
													"expressionType": 2,
													"parameter": {
														"dataValueType": 12,
														"value": true
													}
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "MyCourseModule"
									}
								},
								"sectionBindingColumn": {
									"path": "MyCourse"
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ",",
								"thousandSeparator": " "
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "MyCourses",
							"attributes": {
								"CourseName": {
									"path": "Course.Name",
									"type": "ForwardReference"
								},
								"CourseTypeName": {
									"path": "Course.Type.Name",
									"type": "ForwardReference"
								},
								"ContactName": {
									"path": "Contact.Name",
									"type": "ForwardReference"
								},
								"CourseType": {
									"path": "Course.Type",
									"type": "ForwardReference"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_veb7uee_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "green"
						},
						"theme": "full-fill"
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "GridContainer_orrdo2x",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_ck027es",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_ck027es_title)#",
						"data": {
							"providing": {
								"schemaName": "MyCourseModule",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"268de20d-22d3-448a-bf71-f354d343e50f": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "IsModulePassed"
												},
												"isAggregative": false,
												"dataValueType": 12,
												"rightExpression": {
													"expressionType": 2,
													"parameter": {
														"dataValueType": 12,
														"value": false
													}
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "MyCourseModule"
									}
								},
								"sectionBindingColumn": {
									"path": "MyCourse"
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ",",
								"thousandSeparator": " "
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "MyCourses",
							"attributes": {
								"CourseName": {
									"path": "Course.Name",
									"type": "ForwardReference"
								},
								"CourseTypeName": {
									"path": "Course.Type.Name",
									"type": "ForwardReference"
								},
								"ContactName": {
									"path": "Contact.Name",
									"type": "ForwardReference"
								},
								"CourseType": {
									"path": "Course.Type",
									"type": "ForwardReference"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_ck027es_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "red"
						},
						"theme": "full-fill"
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "GridContainer_orrdo2x",
				"propertyName": "items",
				"index": 1
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfig: /**SCHEMA_VIEW_MODEL_CONFIG*/{
			"attributes": {
				"CurrentModuleName": {
					"modelConfig": {}
				},
				"LookupAttribute_2y1z4oj": {
					"modelConfig": {
						"path": "CourseDS.StudentName"
					}
				},
				"DateTimeAttribute_gp1y2dy": {
					"modelConfig": {
						"path": "CourseDS.DateStart"
					}
				},
				"StringAttribute_48t9pee": {
					"modelConfig": {
						"path": "CourseDS.ModulesFinished"
					}
				},
				"StringAttribute_cvkft7r": {
					"modelConfig": {
						"path": "CourseDS.ModulesRemain"
					}
				},
				"StringAttribute_q4ch6e7": {
					"modelConfig": {
						"path": "CourseDS.Name"
					}
				},
				"LookupAttribute_e26l78a": {
					"modelConfig": {
						"path": "CourseDS.CurrentModule"
					}
				},
				"ModuleId": {
					"modelConfig": {
						"path": "CourseDS.ModuleId"
					}
				},
				"LookupAttribute_xh8lbnp": {
					"modelConfig": {
						"path": "CourseDS.TitleCourse"
					}
				},
				"LookupAttribute_ahumjf3": {
					"modelConfig": {
						"path": "CourseDS.Type"
					}
				},
				"LookupAttribute_l93bh1w": {
					"modelConfig": {
						"path": "CourseDS.CaseStart"
					}
				},
				"CourseName": {
					"modelConfig": {
						"path": "MyCoursesDS.CourseName"
					}
				},
				"CourseTypeName": {
					"modelConfig": {
						"path": "MyCoursesDS.CourseTypeName"
					}
				},
				"ContactName": {
					"modelConfig": {
						"path": "MyCoursesDS.ContactName"
					}
				},
				"CourseType": {
					"modelConfig": {
						"path": "MyCoursesDS.CourseType"
					}
				},
				"NumberAttribute_8ixnv8b": {
					"modelConfig": {
						"path": "MyCoursesDS.ModulesFinished"
					}
				},
				"NumberAttribute_877l0bs": {
					"modelConfig": {
						"path": "MyCoursesDS.ModulesRemain"
					}
				},
				"DateTimeAttribute_a4k08t1": {
					"modelConfig": {
						"path": "MyCoursesDS.CourseStartDate"
					}
				},
				"DateTimeAttribute_nscjiwu": {
					"modelConfig": {
						"path": "MyCoursesDS.CourseDeadlineDate"
					}
				},
				"NumberAttribute_l6y31of": {
					"modelConfig": {
						"path": "MyCoursesDS.CourseCompletion"
					}
				},
				"LookupAttribute_q7xxgl9": {
					"modelConfig": {
						"path": "MyCoursesDS.Contact"
					}
				},
				"NumberAttribute_9xlx0cj": {
					"modelConfig": {
						"path": "MyCoursesDS.ModulesCount"
					}
				},
				"LookupAttribute_grs7ctl": {
					"modelConfig": {
						"path": "MyCoursesDS.Course"
					}
				},
				"LookupAttribute_9t9qvqe": {
					"modelConfig": {}
				},
				"DataGrid_bng6zx4": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_bng6zx4DS",
						"sortingConfig": {
							"default": [
								{
									"direction": "asc",
									"columnName": "Grade"
								}
							]
						}
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_bng6zx4DS_Module": {
								"modelConfig": {
									"path": "DataGrid_bng6zx4DS.Module"
								}
							},
							"DataGrid_bng6zx4DS_Id": {
								"modelConfig": {
									"path": "DataGrid_bng6zx4DS.Id"
								}
							}
						}
					}
				},
				"DataGrid_lmqalsc": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_lmqalscDS",
						"sortingConfig": {
							"default": [
								{
									"direction": "desc",
									"columnName": "Module"
								}
							]
						}
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_lmqalscDS_Module": {
								"modelConfig": {
									"path": "DataGrid_lmqalscDS.Module"
								}
							},
							"DataGrid_lmqalscDS_Id": {
								"modelConfig": {
									"path": "DataGrid_lmqalscDS.Id"
								}
							}
						}
					}
				},
				"LookupAttribute_ndm0yo2": {
					"modelConfig": {
						"path": "MyCoursesDS.CurrentModule"
					}
				}
			}
		}/**SCHEMA_VIEW_MODEL_CONFIG*/,
		modelConfig: /**SCHEMA_MODEL_CONFIG*/{
			"dataSources": {
				"MyCoursesDS": {
					"type": "crt.EntityDataSource",
					"scope": "page",
					"config": {
						"entitySchemaName": "MyCourses",
						"attributes": {
							"CourseName": {
								"path": "Course.Name",
								"type": "ForwardReference"
							},
							"CourseTypeName": {
								"path": "Course.Type.Name",
								"type": "ForwardReference"
							},
							"ContactName": {
								"path": "Contact.Name",
								"type": "ForwardReference"
							},
							"CourseType": {
								"path": "Course.Type",
								"type": "ForwardReference"
							}
						}
					}
				},
				"DataGrid_bng6zx4DS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "MyCourseModule",
						"attributes": {
							"Module": {
								"path": "Module"
							}
						}
					}
				},
				"DataGrid_lmqalscDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "MyCourseModule",
						"attributes": {
							"Module": {
								"path": "Module"
							}
						}
					}
				}
			},
			"primaryDataSourceName": "MyCoursesDS",
			"dependencies": {
				"DataGrid_bng6zx4DS": [
					{
						"attributePath": "MyCourse",
						"relationPath": "MyCoursesDS.Id"
					}
				],
				"DataGrid_lmqalscDS": [
					{
						"attributePath": "MyCourse",
						"relationPath": "MyCoursesDS.Id"
					}
				]
			}
		}/**SCHEMA_MODEL_CONFIG*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "crt.HandleViewModelInitRequest",
				handler: async (request, next) => {
					var moduleOfCourseESQ = Ext.create("Terrasoft.EntitySchemaQuery", {
						rootSchemaName: "MyCourseModule"
					});

					moduleOfCourseESQ.addColumn("MyCourse");
					moduleOfCourseESQ.addColumn("Module");
					moduleOfCourseESQ.addColumn("IsActive");

					moduleOfCourseESQ.filters.add(moduleOfCourseESQ.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"MyCourse",
						location.href.split('/').reverse()[0]
					));

					moduleOfCourseESQ.filters.add(moduleOfCourseESQ.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"IsActive",
						true
					));

					moduleOfCourseESQ.getEntityCollection(function (result) {
						if (result.success && result.collection.collection.length > 0)
							request.$context.attributes.CurrentModuleName = result.collection.collection.items[0].values.Module;	

						return next?.handle(request);
					}, this)
				}
			},
			{
				request: "crt.ClosePageRequest",
				handler: async (request, next) => {
					const handlerChain = sdk.HandlerChainService.instance;

					await handlerChain.process({
						type: 'crt.OpenPageRequest',
						schemaName: 'MyCourses_ListPage'
					});
				}
			},
			{
				request: "crt.SaveRecordRequest",
				handler: async (request, next) => {

					const saveResult = await next.handle(request);

					const handlerChain = sdk.HandlerChainService.instance;

					await handlerChain.process({
						type: 'crt.UpdateRecordRequest',
						entityName: 'App20220603_1618_27',
						recordId: request.$context.Id.__zone_symbol__value
					});

					return saveResult;
				}
			},
		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});