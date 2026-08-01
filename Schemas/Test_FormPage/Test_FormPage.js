define("Test_FormPage", /**SCHEMA_DEPS*/["@creatio/sdk", "ActionDashboardComponent"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(sdk)/**SCHEMA_ARGS*/ {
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
						"rowGap": "none"
					},
					"padding": {
						"top": "small",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#0090E9"
				}
			},
			{
				"operation": "merge",
				"name": "CardContentContainer",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 9
					}
				}
			},
			{
				"operation": "merge",
				"name": "ControlGroupContainer",
				"values": {
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					}
				}
			},
			{
				"operation": "insert",
				"name": "Button_gzc8hmn",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_gzc8hmn_caption)#",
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
				"name": "Button_kp1as6c",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_kp1as6c_caption)#",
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
				"name": "Button_upcmua2",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_upcmua2_caption)#",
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
				"name": "ExpansionPanel_op8skv9",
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
					"title": "#ResourceString(ExpansionPanel_op8skv9_title)#",
					"toggleType": "material",
					"togglePosition": "after",
					"expanded": true,
					"labelColor": "#004FD6",
					"fullWidthHeader": true,
					"titleWidth": "90"
				},
				"parentName": "LeftAreaContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsGridContainer_16d0cb44-0425-44a3-daee-179122fd665b",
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
				"parentName": "ExpansionPanel_op8skv9",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsInnerFlexContainer_4a0a3f26-ed56-9f3b-84c3-2d97217ac7c8",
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
				"parentName": "ExpansionPanelToolsGridContainer_16d0cb44-0425-44a3-daee-179122fd665b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_c0707811-cfdd-d663-7411-73d83a55d97f",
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
				"parentName": "ExpansionPanel_op8skv9",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Name",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.Name",
					"control": "$Name",
					"multiline": false
				},
				"parentName": "ExpansionPanelGridContainer_c0707811-cfdd-d663-7411-73d83a55d97f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComboBox_xy2yyqx",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_8k7xjkx",
					"label": "$Resources.Strings.LookupAttribute_8k7xjkx",
					"labelPosition": "auto",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_c0707811-cfdd-d663-7411-73d83a55d97f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ComboBox_t4f8bsz",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_43omgkf",
					"label": "$Resources.Strings.LookupAttribute_43omgkf",
					"labelPosition": "auto",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_c0707811-cfdd-d663-7411-73d83a55d97f",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ComboBox_il52cxr",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 4,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_ow4d64q",
					"label": "$Resources.Strings.LookupAttribute_ow4d64q",
					"labelPosition": "auto",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_c0707811-cfdd-d663-7411-73d83a55d97f",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ComboBox_ff2at61",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 5,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_rcg5c8d",
					"label": "$Resources.Strings.LookupAttribute_rcg5c8d",
					"labelPosition": "auto",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_c0707811-cfdd-d663-7411-73d83a55d97f",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Checkbox_9r019u8",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 6,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Checkbox",
					"control": "$BooleanAttribute_iyo4jzs",
					"label": "$Resources.Strings.BooleanAttribute_iyo4jzs",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_c0707811-cfdd-d663-7411-73d83a55d97f",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ActionDashboard_o2p50dh",
				"values": {
					"type": "crt.ActionDashboard",
					"allowedActions": [
						"Call",
						"Email",
						"Feed",
						"Task"
					],
					"title": "#ResourceString(ActionDashboard_o2p50dh_title)#"
				},
				"parentName": "CardContentContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_kkhek80",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 3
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
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Button_p1v14cp",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_p1v14cp_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "ProcessAddQuestion",
							"processRunType": "ForTheSelectedPage",
							"recordIdProcessParameterName": "Test"
						}
					},
					"icon": "add-button-icon",
					"iconPosition": "left-icon"
				},
				"parentName": "GridContainer_kkhek80",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_qhoffs9",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DataGrid",
					"items": "$DataGrid_qhoffs9",
					"primaryColumnName": "DataGrid_qhoffs9DS_Id",
					"columns": [
						{
							"id": "f36d3dc1-43ad-5b3e-9277-bce7c92146c7",
							"code": "DataGrid_qhoffs9DS_Name",
							"caption": "#ResourceString(DataGrid_qhoffs9DS_Name)#",
							"dataValueType": 28
						},
						{
							"id": "06d1ba15-48ce-6419-2019-088664e7a357",
							"code": "DataGrid_qhoffs9DS_CreatedBy",
							"caption": "#ResourceString(DataGrid_qhoffs9DS_CreatedBy)#",
							"dataValueType": 10
						},
						{
							"id": "095fcb0a-2c82-5667-a346-2c77caf42a61",
							"code": "DataGrid_qhoffs9DS_CreatedOn",
							"caption": "#ResourceString(DataGrid_qhoffs9DS_CreatedOn)#",
							"dataValueType": 7
						},
						{
							"id": "da6a4860-e350-2d2a-2f5f-817d9cdb1f92",
							"code": "DataGrid_qhoffs9DS_True",
							"caption": "#ResourceString(DataGrid_qhoffs9DS_True)#",
							"dataValueType": 12
						}
					]
				},
				"parentName": "GridContainer_kkhek80",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_vmqgvxz",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 4,
						"colSpan": 2,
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
					"items": []
				},
				"parentName": "ControlGroupContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_wglqi1h",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 5,
						"colSpan": 2,
						"rowSpan": 4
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
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Button_adcyocq",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_adcyocq_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "ProcessAddAnswer",
							"processRunType": "ForTheSelectedPage",
							"recordIdProcessParameterName": "ProcessSchemaParameter1"
						}
					},
					"icon": "add-button-icon",
					"iconPosition": "left-icon"
				},
				"parentName": "GridContainer_wglqi1h",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_g9ho9wm",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 4
					},
					"type": "crt.DataGrid",
					"items": "$DataGrid_g9ho9wm",
					"primaryColumnName": "DataGrid_g9ho9wmDS_Id",
					"columns": [
						{
							"id": "c107cfc8-f993-dc27-17c6-b9f177fb8ba5",
							"code": "DataGrid_g9ho9wmDS_Name",
							"caption": "#ResourceString(DataGrid_g9ho9wmDS_Name)#",
							"dataValueType": 28
						},
						{
							"id": "d5394e76-4af0-94de-7e03-ebbe3e8cf128",
							"code": "DataGrid_g9ho9wmDS_CreatedBy",
							"caption": "#ResourceString(DataGrid_g9ho9wmDS_CreatedBy)#",
							"dataValueType": 10
						},
						{
							"id": "8447dab5-df33-9795-d204-4cfa497e30dc",
							"code": "DataGrid_g9ho9wmDS_CreatedOn",
							"caption": "#ResourceString(DataGrid_g9ho9wmDS_CreatedOn)#",
							"dataValueType": 7
						}
					]
				},
				"parentName": "GridContainer_wglqi1h",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_ecjnkfm",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 4
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_ecjnkfm_title)#",
						"data": {
							"providing": {
								"schemaName": "TestQuestion",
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
										"items": {},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "TestQuestion"
									}
								},
								"sectionBindingColumn": {
									"path": "Test"
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"thousandSeparator": ","
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "Test"
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_ecjnkfm_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "celestial-blue"
						},
						"theme": "full-fill"
					},
					"selected": true,
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "CardContentWrapper",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_eyz5y4z",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 6,
						"colSpan": 1,
						"rowSpan": 4
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_eyz5y4z_title)#",
						"data": {
							"providing": {
								"schemaName": "TestAnswers",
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
										"items": {},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "TestAnswers"
									}
								},
								"sectionBindingColumn": {
									"path": null
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_eyz5y4z_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "celestial-blue"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "CardContentWrapper",
				"propertyName": "items",
				"index": 3
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfig: /**SCHEMA_VIEW_MODEL_CONFIG*/{
			"attributes": {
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
				"LookupAttribute_43omgkf": {
					"modelConfig": {
						"path": "PDS.Type"
					}
				},
				"LookupAttribute_ow4d64q": {
					"modelConfig": {
						"path": "PDS.Diff"
					}
				},
				"BooleanAttribute_omdx5sb": {
					"modelConfig": {
						"path": "PDS.Column4"
					}
				},
				"LookupAttribute_rcg5c8d": {
					"modelConfig": {
						"path": "PDS.Course"
					}
				},
				"LookupAttribute_8k7xjkx": {
					"modelConfig": {
						"path": "PDS.Category"
					}
				},
				"DataGrid_g9ho9wm": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_g9ho9wmDS"
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_g9ho9wmDS_Name": {
								"modelConfig": {
									"path": "DataGrid_g9ho9wmDS.Name"
								}
							},
							"DataGrid_g9ho9wmDS_CreatedBy": {
								"modelConfig": {
									"path": "DataGrid_g9ho9wmDS.CreatedBy"
								}
							},
							"DataGrid_g9ho9wmDS_CreatedOn": {
								"modelConfig": {
									"path": "DataGrid_g9ho9wmDS.CreatedOn"
								}
							},
							"DataGrid_g9ho9wmDS_Id": {
								"modelConfig": {
									"path": "DataGrid_g9ho9wmDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_qhoffs9": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_qhoffs9DS"
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_qhoffs9DS_Name": {
								"modelConfig": {
									"path": "DataGrid_qhoffs9DS.Name"
								}
							},
							"DataGrid_qhoffs9DS_CreatedBy": {
								"modelConfig": {
									"path": "DataGrid_qhoffs9DS.CreatedBy"
								}
							},
							"DataGrid_qhoffs9DS_CreatedOn": {
								"modelConfig": {
									"path": "DataGrid_qhoffs9DS.CreatedOn"
								}
							},
							"DataGrid_qhoffs9DS_True": {
								"modelConfig": {
									"path": "DataGrid_qhoffs9DS.True"
								}
							},
							"DataGrid_qhoffs9DS_Id": {
								"modelConfig": {
									"path": "DataGrid_qhoffs9DS.Id"
								}
							}
						}
					}
				},
				"BooleanAttribute_iyo4jzs": {
					"modelConfig": {
						"path": "PDS.Active"
					}
				}
			}
		}/**SCHEMA_VIEW_MODEL_CONFIG*/,
		modelConfig: /**SCHEMA_MODEL_CONFIG*/{
			"dataSources": {
				"PDS": {
					"type": "crt.EntityDataSource",
					"config": {
						"entitySchemaName": "Test"
					},
					"scope": "page"
				},
				"DataGrid_g9ho9wmDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "TestAnswers",
						"attributes": {
							"Name": {
								"path": "Name"
							},
							"CreatedBy": {
								"path": "CreatedBy"
							},
							"CreatedOn": {
								"path": "CreatedOn"
							}
						}
					}
				},
				"DataGrid_qhoffs9DS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "TestQuestion",
						"attributes": {
							"Name": {
								"path": "Name"
							},
							"CreatedBy": {
								"path": "CreatedBy"
							},
							"CreatedOn": {
								"path": "CreatedOn"
							},
							"True": {
								"path": "True"
							}
						}
					}
				}
			},
			"primaryDataSourceName": "PDS",
			"dependencies": {
				"DataGrid_g9ho9wmDS": [
					{
						"attributePath": "Test",
						"relationPath": "PDS.Id"
					}
				],
				"DataGrid_qhoffs9DS": [
					{
						"attributePath": "Test",
						"relationPath": "PDS.Id"
					}
				]
			}
		}/**SCHEMA_MODEL_CONFIG*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "crt.ClosePageRequest",
				handler: async (request, next) => {
					const handlerChain = sdk.HandlerChainService.instance;

					await handlerChain.process({
						type: 'crt.OpenPageRequest',
						schemaName: 'Test_ListPage'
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
						entityName: 'Test',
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