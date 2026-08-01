define("Course_FormPage", /**SCHEMA_DEPS*/["@creatio/sdk", "LMSConstantsJs", "sandbox", "ManagerModule", "ActionDashboardComponent"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(sdk, constants, sandbox, ManagerModule)/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "ActionButtonsContainer",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					}
				}
			},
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
				"name": "LeftAreaProfileContainer"
			},
			{
				"operation": "merge",
				"name": "LeftAreaContainer",
				"values": {
					"columns": [
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": "small"
					},
					"padding": {
						"top": "small",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "#0090E9",
					"borderRadius": "large",
					"layoutConfig": {}
				}
			},
			{
				"operation": "merge",
				"name": "ControlGroupContainer",
				"values": {
					"gap": {
						"columnGap": "large",
						"rowGap": "small"
					},
					"padding": {
						"top": "large",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#0090E9"
				}
			},
			{
				"operation": "insert",
				"name": "FlexContainer_o7my67x",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.FlexContainer",
					"direction": "row",
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"justifyContent": "end",
					"gap": "small"
				},
				"parentName": "ActionContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Button_wjantch",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_wjantch_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Button_p297z1n",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_p297z1n_caption)#",
					"color": "default",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Button_0ncdout",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_0ncdout_caption)#",
					"color": "default",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Button_f7ez1k4",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_f7ez1k4_caption)#",
					"color": "default",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Button_fcwznxt",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_fcwznxt_caption)#",
					"color": "default",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text",
					"layoutConfig": {}
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "GridContainer_o6i3gvb",
				"values": {
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "small"
					},
					"items": [],
					"padding": {
						"top": "small",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "#0090E9",
					"borderRadius": "large"
				},
				"parentName": "LeftModulesContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_htk3ogd",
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
					"title": "#ResourceString(ExpansionPanel_htk3ogd_title)#",
					"toggleType": "material",
					"togglePosition": "after",
					"expanded": true,
					"labelColor": "#004fd6",
					"fullWidthHeader": true,
					"titleWidth": "90"
				},
				"parentName": "GridContainer_o6i3gvb",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsGridContainer_37088d80-2e50-693b-489d-bc1185212714",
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
				"parentName": "ExpansionPanel_htk3ogd",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsInnerFlexContainer_7565ee0b-2208-e447-fe58-68530e4f664f",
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
				"parentName": "ExpansionPanelToolsGridContainer_37088d80-2e50-693b-489d-bc1185212714",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)",
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": 24,
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_htk3ogd",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Input_xo0mfvc",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"multiline": false,
					"control": "$Name",
					"label": "$Resources.Strings.Name",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComboBox_7yvigyf",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_bc7ioyu_jsx0zrf",
					"label": "$Resources.Strings.LookupAttribute_bc7ioyu_jsx0zrf",
					"labelPosition": "auto",
					"isAddAllowed": true,
					"showValueAsLink": true
				},
				"parentName": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DateTimePicker_dowq2de",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DateTimePicker",
					"pickerType": "datetime",
					"control": "$DateTimeAttribute_wjz6daw",
					"label": "$Resources.Strings.DateTimeAttribute_wjz6daw",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DateTimePicker_27evuet",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 3,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DateTimePicker",
					"pickerType": "date",
					"control": "$DateTimeAttribute_1s0t1y6",
					"label": "$Resources.Strings.DateTimeAttribute_1s0t1y6",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ComboBox_894j30l",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 4,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_zdzqd7a",
					"label": "$Resources.Strings.LookupAttribute_zdzqd7a",
					"labelPosition": "auto",
					"isAddAllowed": true,
					"showValueAsLink": true
				},
				"parentName": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ComboBox_zqqanzy",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 4,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_qsjp26a",
					"label": "$Resources.Strings.LookupAttribute_qsjp26a",
					"labelPosition": "auto",
					"isAddAllowed": true,
					"showValueAsLink": true
				},
				"parentName": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ComboBox_ksjvatf",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 5,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_k55ylnc",
					"label": "$Resources.Strings.LookupAttribute_k55ylnc",
					"labelPosition": "auto",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "NumberInput_10bfkxd",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 6,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"control": "$NumberAttribute_dd22gky",
					"label": "$Resources.Strings.NumberAttribute_dd22gky",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "NumberInput_r42hpl4",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 7,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"control": "$NumberAttribute_l95jlmh",
					"label": "$Resources.Strings.NumberAttribute_l95jlmh",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "NumberInput_7e0ydhg",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 8,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"control": "$NumberAttribute_ii70d5k",
					"label": "$Resources.Strings.NumberAttribute_ii70d5k",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_1976c6e5-5caf-78f2-cb03-026486d2cca0",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_icbuxvp",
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
					"title": "#ResourceString(ExpansionPanel_icbuxvp_title)#",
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
				"name": "ExpansionPanelToolsGridContainer_1266ba9a-f5c7-f8e4-c787-d2fb5b930d9b",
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
				"parentName": "ExpansionPanel_icbuxvp",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsInnerFlexContainer_de5c140b-ac69-770a-2400-cfe8f13dbf0e",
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
				"parentName": "ExpansionPanelToolsGridContainer_1266ba9a-f5c7-f8e4-c787-d2fb5b930d9b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_0e3b48f4-4cbf-24f7-2ee5-84bde7962341",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)",
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": 24,
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_icbuxvp",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Checkbox_g5j7ac9",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Checkbox",
					"control": "$BooleanAttribute_q2n8dn4",
					"label": "$Resources.Strings.BooleanAttribute_q2n8dn4",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_0e3b48f4-4cbf-24f7-2ee5-84bde7962341",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Checkbox_btj33sa",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Checkbox",
					"control": "$BooleanAttribute_q23yb0x",
					"label": "$Resources.Strings.BooleanAttribute_q23yb0x",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_0e3b48f4-4cbf-24f7-2ee5-84bde7962341",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ActionDashboard_wuvr5j1",
				"values": {
					"type": "crt.ActionDashboard",
					"allowedActions": [
						"Call",
						"Email",
						"Feed",
						"Task"
					],
					"title": "#ResourceString(ActionDashboard_wuvr5j1_title)#"
				},
				"parentName": "CardContentContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Label_wfiedsk",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_wfiedsk_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "ControlGroupContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_4avn4c3",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 2,
						"rowSpan": 12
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
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "primary",
					"borderRadius": "medium"
				},
				"parentName": "ControlGroupContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_qutiiu1",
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
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "primary",
					"borderRadius": "medium"
				},
				"parentName": "GridContainer_4avn4c3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Button_iu0333o",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_iu0333o_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.OpenModulesLookup"
					},
					"iconPosition": "left-icon",
					"icon": "add-button-icon"
				},
				"parentName": "GridContainer_qutiiu1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ModuleOfCourseDataGrid",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DataGrid",
					"items": "$ModuleOfCourseDataGrid",
					"primaryColumnName": "ModuleOfCourseDataGridDS_Id",
					"columns": [
						{
							"id": "db29e364-358d-23d3-bc91-266cc105f88f",
							"code": "ModuleOfCourseDataGridDS_Title",
							"caption": "#ResourceString(ModuleOfCourseDataGridDS_Title)#",
							"dataValueType": 27
						}
					]
				},
				"parentName": "GridContainer_qutiiu1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_licrid5",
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
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_4avn4c3",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_ax9z5t2",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large"
					},
					"items": [],
					"padding": {
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "primary",
					"borderRadius": "medium"
				},
				"parentName": "GridContainer_4avn4c3",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Button_c20x3dv",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_c20x3dv_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.CreateRecordRequest",
						"params": {
							"entityName": "Test",
							"defaultValues": [
								{
									"attributeName": "Course",
									"value": {
										"value": "$Id",
										"displayValue": "$Name"
									}
								}
							]
						}
					},
					"icon": "add-button-icon",
					"iconPosition": "left-icon"
				},
				"parentName": "GridContainer_ax9z5t2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_fk9orpf",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DataGrid",
					"items": "$DataGrid_fk9orpf",
					"primaryColumnName": "DataGrid_fk9orpfDS_Id",
					"columns": [
						{
							"id": "b223dee8-77f1-d5b6-bdd9-adba804abe59",
							"code": "DataGrid_fk9orpfDS_Name",
							"caption": "#ResourceString(DataGrid_fk9orpfDS_Name)#",
							"dataValueType": 28
						}
					]
				},
				"parentName": "GridContainer_ax9z5t2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_210wbk7",
				"values": {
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
				"parentName": "MainContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Label_cy0fxis",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_cy0fxis_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_210wbk7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_2xty2na",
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
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "primary",
					"borderRadius": "medium"
				},
				"parentName": "GridContainer_210wbk7",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_ftns1wh",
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
						"columnGap": "none",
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
				"parentName": "GridContainer_2xty2na",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FlexContainer_oy8srgw",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.FlexContainer",
					"direction": "row",
					"items": []
				},
				"parentName": "GridContainer_ftns1wh",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Button_7nrgqru",
				"values": {
					"layoutConfig": {},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_7nrgqru_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "usr.OpenContactsLookup"
					},
					"visible": "$IsAddStudentsButtonVisible",
					"icon": "add-button-icon",
					"iconPosition": "left-icon"
				},
				"parentName": "FlexContainer_oy8srgw",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FlexContainer_um22yvz",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.FlexContainer",
					"direction": "row",
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"justifyContent": "end",
					"gap": "small"
				},
				"parentName": "GridContainer_ftns1wh",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Button_sdktyi0",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_sdktyi0_caption)#",
					"color": "default",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "StartCourseForTheAudienceProcess",
							"processRunType": "ForTheSelectedPage",
							"recordIdProcessParameterName": "CourseId"
						}
					},
					"iconPosition": "right-icon",
					"icon": "process-button-icon"
				},
				"parentName": "FlexContainer_um22yvz",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Students_DataGrid",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DataGrid",
					"items": "$Students_DataGrid",
					"primaryColumnName": "Students_DataGridDS_Id",
					"columns": [
						{
							"id": "eb344146-c596-31b1-47a3-03634eaaafe6",
							"code": "Students_DataGridDS_Studi",
							"caption": "#ResourceString(Students_DataGridDS_Studi)#",
							"dataValueType": 10,
							"sticky": true
						},
						{
							"id": "354bbb16-c327-418b-8143-32d61fe0df72",
							"code": "Students_DataGridDS_CreatedOn",
							"caption": "#ResourceString(Students_DataGridDS_CreatedOn)#",
							"dataValueType": 7,
							"sticky": true
						},
						{
							"id": "fd20846d-928b-72cd-de8c-5bf8ef9eb600",
							"code": "Students_DataGridDS_Course",
							"caption": "#ResourceString(Students_DataGridDS_Course)#",
							"dataValueType": 10,
							"sticky": true
						}
					],
					"visible": "$IsStudentsGridVisible",
					"multiSelect": true
				},
				"parentName": "GridContainer_2xty2na",
				"propertyName": "items",
				"index": 1
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfig: /**SCHEMA_VIEW_MODEL_CONFIG*/{
			"attributes": {
				"IsAddStudentsButtonVisible": {
					"value": true
				},
				"IsStudentsGridVisible": {
					"value": true
				},
				"IsSelectionGridVisibile": {
					"value": false
				},
				"IsAddSelectedStudentsButtonVisible": {
					"value": false
				},
				"IsStopSelectStudentsButtonVisible": {
					"value": false
				},
				"IsCourseCompletion": {
					"value": false
				},
				"IsActionDashboardVisible": {
					"value": false
				},
				"Name": {
					"modelConfig": {
						"path": "PDS.Name"
					}
				},
				"Id": {
					"modelConfig": {
						"path": "PDS.Id"
					}
				},
				"DateTimeAttribute_wjz6daw": {
					"modelConfig": {
						"path": "PDS.CreatedOn"
					}
				},
				"LookupAttribute_zdzqd7a": {
					"modelConfig": {
						"path": "PDS.Type"
					}
				},
				"LookupAttribute_qsjp26a": {
					"modelConfig": {
						"path": "PDS.GradeType"
					}
				},
				"DateTimeAttribute_1s0t1y6": {
					"modelConfig": {
						"path": "PDS.Deadline"
					}
				},
				"BooleanAttribute_q2n8dn4": {
					"modelConfig": {
						"path": "PDS.NotiStudent"
					}
				},
				"BooleanAttribute_q23yb0x": {
					"modelConfig": {
						"path": "PDS.NotiSupervisor"
					}
				},
				"LookupAttribute_vugg186": {
					"modelConfig": {
						"path": "PDS.Status"
					}
				},
				"DataGrid_1jbmm9x": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_1jbmm9xDS"
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_1jbmm9xDS_Name": {
								"modelConfig": {
									"path": "DataGrid_1jbmm9xDS.Name"
								}
							},
							"DataGrid_1jbmm9xDS_Id": {
								"modelConfig": {
									"path": "DataGrid_1jbmm9xDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_crpirp5": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_crpirp5DS"
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_crpirp5DS_Name": {
								"modelConfig": {
									"path": "DataGrid_crpirp5DS.Name"
								}
							},
							"DataGrid_crpirp5DS_Id": {
								"modelConfig": {
									"path": "DataGrid_crpirp5DS.Id"
								}
							}
						}
					}
				},
				"LookupAttribute_bc7ioyu_jsx0zrf": {
					"modelConfig": {
						"path": "PDS.CreatedBy"
					}
				},
				"DataGrid_0ibh877": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_0ibh877DS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_0ibh877_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_0ibh877DS_Name": {
								"modelConfig": {
									"path": "DataGrid_0ibh877DS.Name"
								}
							},
							"DataGrid_0ibh877DS_Id": {
								"modelConfig": {
									"path": "DataGrid_0ibh877DS.Id"
								}
							}
						}
					}
				},
				"DataGrid_0ibh877_PredefinedFilter": {
					"value": null
				},
				"ModuleOfCourseDataGrid": {
					"isCollection": true,
					"modelConfig": {
						"path": "ModuleOfCourseDataGridDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "ModuleOfCourseDataGrid_PredefinedFilter"
							}
						],
						"sortingConfig": {
							"default": [
								{
									"direction": "asc",
									"columnName": "ModuleOfCourseDataGridDS_Course"
								}
							]
						}
					},
					"viewModelConfig": {
						"attributes": {
							"ModuleOfCourseDataGridDS_Title": {
								"modelConfig": {
									"path": "ModuleOfCourseDataGridDS.Title"
								}
							},
							"ModuleOfCourseDataGridDS_ModuleOfCourseDataGridDS_Id": {
								"modelConfig": {
									"path": "ModuleOfCourseDataGridDS.ModuleOfCourseDataGridDS_Id"
								}
							}
						}
					}
				},
				"DataGrid_fk9orpf": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_fk9orpfDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_fk9orpf_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_fk9orpfDS_Name": {
								"modelConfig": {
									"path": "DataGrid_fk9orpfDS.Name"
								}
							},
							"DataGrid_fk9orpfDS_Id": {
								"modelConfig": {
									"path": "DataGrid_fk9orpfDS.Id"
								}
							}
						}
					}
				},
				"LookupAttribute_k55ylnc": {
					"modelConfig": {
						"path": "PDS.CaseStart"
					}
				},
				"NumberAttribute_dd22gky": {
					"modelConfig": {
						"path": "PDS.CourseCompletion"
					}
				},
				"NumberAttribute_l95jlmh": {
					"modelConfig": {
						"path": "PDS.TimePassing"
					}
				},
				"NumberAttribute_ii70d5k": {
					"modelConfig": {
						"path": "PDS.Grade"
					}
				},
				"Students_DataGrid": {
					"isCollection": true,
					"modelConfig": {
						"path": "Students_DataGridDS"
					},
					"viewModelConfig": {
						"attributes": {
							"Students_DataGridDS_Studi": {
								"modelConfig": {
									"path": "Students_DataGridDS.Studi"
								}
							},
							"Students_DataGridDS_CreatedOn": {
								"modelConfig": {
									"path": "Students_DataGridDS.CreatedOn"
								}
							},
							"Students_DataGridDS_Course": {
								"modelConfig": {
									"path": "Students_DataGridDS.Course"
								}
							},
							"Students_DataGridDS_Id": {
								"modelConfig": {
									"path": "Students_DataGridDS.Id"
								}
							}
						}
					}
				},
				"Parameter_a6iwyjl": {
					"modelConfig": {
						"path": "PDS.TitleCourse"
					}
				},
				"Student_List": {
					"isCollection": true,
					"modelConfig": {
						"path": "Student_ListDS",
						"sortingConfig": {
							"default": [
								{
									"direction": "asc",
									"columnName": "Email"
								}
							]
						}
					},
					"viewModelConfig": {
						"attributes": {
							"Student_ListDS_Name": {
								"modelConfig": {
									"path": "Student_ListDS.Name"
								}
							},
							"Student_ListDS_Email": {
								"modelConfig": {
									"path": "Student_ListDS.Email"
								}
							},
							"Student_ListDS_Job": {
								"modelConfig": {
									"path": "Student_ListDS.Job"
								}
							},
							"Student_ListDS_Id": {
								"modelConfig": {
									"path": "Student_ListDS.Id"
								}
							}
						}
					}
				},
				"dataGrid4e5e0053-6661-c44c-55b0-54efc13dfa8c": {
					"isCollection": true,
					"modelConfig": {
						"path": "dataGrid4e5e0053-6661-c44c-55b0-54efc13dfa8cDS"
					},
					"viewModelConfig": {
						"attributes": {
							"dataGrid4e5e0053-6661-c44c-55b0-54efc13dfa8cDS_Name": {
								"modelConfig": {
									"path": "dataGrid4e5e0053-6661-c44c-55b0-54efc13dfa8cDS.Name"
								}
							},
							"dataGrid4e5e0053-6661-c44c-55b0-54efc13dfa8cDS_Id": {
								"modelConfig": {
									"path": "dataGrid4e5e0053-6661-c44c-55b0-54efc13dfa8cDS.Id"
								}
							}
						}
					}
				},
				"TitleCourseTitleCourse": {
					"modelConfig": {
						"path": "PDS.TitleCourseTitleCourse"
					}
				},
				"DataGrid_fk9orpf_PredefinedFilter": {
					"value": null
				},
				"ModuleOfCourseDataGrid_PredefinedFilter": {
					"value": null
				}
			}
		}/**SCHEMA_VIEW_MODEL_CONFIG*/,
		modelConfig: /**SCHEMA_MODEL_CONFIG*/{
			"dataSources": {
				"PDS": {
					"type": "crt.EntityDataSource",
					"config": {
						"entitySchemaName": "Course",
						"attributes": {
							"TitleCourseTitleCourse": {
								"path": "TitleCourse.TitleCourse",
								"type": "ForwardReference"
							}
						}
					},
					"scope": "page"
				},
				"DataGrid_1jbmm9xDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "CourseFile",
						"attributes": {
							"Name": {
								"path": "Name"
							}
						}
					}
				},
				"DataGrid_crpirp5DS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Module",
						"attributes": {
							"Name": {
								"path": "Name"
							}
						}
					}
				},
				"DataGrid_0ibh877DS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "EducationMaterial",
						"attributes": {
							"Name": {
								"path": "Name"
							}
						}
					}
				},
				"ModuleOfCourseDataGridDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "ModuleOfCourse",
						"attributes": {
							"Title": {
								"path": "Title"
							}
						}
					}
				},
				"DataGrid_fk9orpfDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Test",
						"attributes": {
							"Name": {
								"path": "Name"
							}
						}
					}
				},
				"Students_DataGridDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "CourseAudience",
						"attributes": {
							"Studi": {
								"path": "Studi"
							},
							"CreatedOn": {
								"path": "CreatedOn"
							},
							"Course": {
								"path": "Course"
							}
						}
					}
				},
				"Student_ListDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Contact",
						"attributes": {
							"Name": {
								"path": "Name"
							},
							"Email": {
								"path": "Email"
							},
							"Job": {
								"path": "Job"
							}
						}
					}
				},
				"dataGrid4e5e0053-6661-c44c-55b0-54efc13dfa8cDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Contact",
						"attributes": {
							"Name": {
								"path": "Name"
							}
						}
					}
				}
			},
			"primaryDataSourceName": "PDS",
			"dependencies": {
				"Students_DataGridDS": [
					{
						"attributePath": "Course",
						"relationPath": "PDS.Id"
					}
				],
				"ModuleOfCourseDataGridDS": [
					{
						"attributePath": "Course",
						"relationPath": "PDS.Id"
					}
				],
				"DataGrid_fk9orpfDS": [
					{
						"attributePath": "Course",
						"relationPath": "PDS.Id"
					}
				]
			}
		}/**SCHEMA_MODEL_CONFIG*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "crt.HandleViewModelInitRequest",
				handler: async (request, next) => {
					if (ManagerModule == Terrasoft.ManagerModule) 
						ManagerModule = Ext.create(Terrasoft.ManagerModule);
					
					return next?.handle(request);
                }
            },
			{
				request: "crt.ClosePageRequest",
				handler: async (request, next) => {
					const handlerChain = sdk.HandlerChainService.instance;

					await handlerChain.process({
						type: 'crt.OpenPageRequest',
						schemaName: 'Course_ListPage'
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
						entityName: 'Course',
						recordId: request.$context.Id.__zone_symbol__value
					});

					return saveResult;
				}
            },
			{
				request: "usr.OpenContactsLookup",
				handler: function (request) {
					var config = {
						entitySchemaName: "Contact",
						multiSelect: true
					};

					const contactInStudentsIds = Array.from(request.$context.Students_DataGrid.__zone_symbol__value.map(x => x.attributes.Students_DataGridDS_Studi.value));
					config.filters = Ext.create("Terrasoft.FilterGroup");
					contactInStudentsIds.forEach((id) => {
						config.filters.addItem(
							Terrasoft.createColumnFilterWithParameter(
								Terrasoft.ComparisonType.NOT_EQUAL, "Id", id)
						);
					})

					Terrasoft.LookupUtilities.open({
						"lookupConfig": config,
						"sandbox": sandbox.prototype,
					}, function (args) {
						const contactIds = args.selectedRows.getItems().map(x => x.Id);
						var bq = Ext.create("Terrasoft.BatchQuery");
						const courseId = request.$context.attributes.Id;
						contactIds.forEach((contactId) => {
							let insert = Ext.create("Terrasoft.InsertQuery", {
								rootSchemaName: "CourseAudience"
							});

							insert.setParameterValue("Studi", contactId, Terrasoft.DataValueType.GUID);
							insert.setParameterValue("Course", courseId, Terrasoft.DataValueType.GUID);
							bq.add(insert);
						});

						bq.execute(function () {
							ManagerModule.refreshPage();
						}, request.$context);
					}, this);
				}
			},
			{
				request: "crt.OpenModulesLookup",
				handler: (request, next) => {
					var config = {
						entitySchemaName: "Module",
						multiSelect: true
					};

					var moduleOfCourseESQ = Ext.create("Terrasoft.EntitySchemaQuery", {
						rootSchemaName: "ModuleOfCourse"
					});

					moduleOfCourseESQ.addColumn("Course");
					moduleOfCourseESQ.addColumn("Module");

					moduleOfCourseESQ.filters.add(moduleOfCourseESQ.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"Course",
						request.$context.attributes.Id
					));

					moduleOfCourseESQ.getEntityCollection(function (result) {
						var modulesInModuleOfCourseIds = [];

						if (result.success && result.collection.collection.length > 0) {
							Terrasoft.each(result.collection.collection.items, function (module) {
								modulesInModuleOfCourseIds.push(module.values.Module.value);
							}, this);
						}

						config.filters = Ext.create("Terrasoft.FilterGroup");
						modulesInModuleOfCourseIds.forEach((id) => {
							config.filters.addItem(
								Terrasoft.createColumnFilterWithParameter(
									Terrasoft.ComparisonType.NOT_EQUAL, "Id", id)
							);
						})

						Terrasoft.LookupUtilities.open({
							"lookupConfig": config,
							"sandbox": sandbox.prototype,
						}, function (args) {
							const moduleIds = args.selectedRows.getItems().map(x => x.Id);
							var bq = Ext.create("Terrasoft.BatchQuery");
							const courseId = request.$context.attributes.Id;
							moduleIds.forEach((moduleId) => {
								let insert = Ext.create("Terrasoft.InsertQuery", {
									rootSchemaName: "ModuleOfCourse"
								});

								insert.setParameterValue("Module", moduleId, Terrasoft.DataValueType.GUID);
								insert.setParameterValue("Course", courseId, Terrasoft.DataValueType.GUID);
								bq.add(insert);
							});

							bq.execute(function () {
								ManagerModule.refreshPage(this);
							}, request.$context);
						}, this);
                    }, this);
				}
            }
        ]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});