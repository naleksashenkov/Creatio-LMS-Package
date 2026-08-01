define("CourseManagementActionsDashboard", ["@creatio/sdk", "Base7xWebComponentModule", "css!ActionDashboardComponent",
    "ActionsDashboardUtils", "css!ActionsDashboardCSS", "css!BaseStageControl"], function (sdk, Base7xWebComponentModule) {
    class CourseManagementActionsDashboard extends Base7xWebComponentModule {
            _moduleId;
            _entitySchemaName;
            _primaryColumnValue;
            _primaryDisplayColumnValue;
            _operation;
            _allowedActions;
            _actionsMapping = [];

            constructor() {
                super("SectionActionsDashboard");
                this._actionsMapping = {
                    Dashboard: 'DashboardTab',
                    Call: 'CallMessageTab',
                    Email: 'EmailMessageTab',
                    Feed: 'SocialMessageTab',
                    Task: 'TaskMessageTab'
                };
            }

            get actionsMapping() {
                return this._actionsMapping;
            }

            get allowedActions() {
                return this._allowedActions;
            }

            set allowedActions(value) {
                const actions = [this.actionsMapping["Dashboard"]];
                value.forEach((el) => {
                    const action = this.actionsMapping[el];
                    if (action) {
                        actions.push(action);
                    }
                }, this);
                this._allowedActions = actions;
            }

            get operation() {
                return this._operation;
            }
            set operation(value) {
                this._operation = value;
            }

            get entitySchemaName() { return this._entitySchemaName; }
            set entitySchemaName(value) {
                this._entitySchemaName = value;
                this.initContext(async () => {
                    this._showLoadingSkeleton();
                    this._moduleId = this.sandbox.id + "_ActionDashboardComponent";
                    this.operation = await this.sandbox.publish("GetOperation");
                    this.loadActionDashboardModule();
                });
            }

            get primaryColumnValue() { return this._primaryColumnValue; }
            set primaryColumnValue(value) {
                this._primaryColumnValue = value;
            }
            get primaryDisplayColumnValue() { return this._primaryDisplayColumnValue; }
            set primaryDisplayColumnValue(value) {
                this._primaryDisplayColumnValue = value;
            }

            _showLoadingSkeleton() {
                const selector = "DcmActionsDashboardContainer";
                const wrapHtml = this.ext.String.format("<div id=\"{0}\"></div>", selector);
                const element = Ext.select("#" + this.id).elements[0];
                this.ext.DomHelper.insertHtml("afterBegin", element, wrapHtml);
                this.terrasoft.ActionsDashboardUtils.showMask({
                    showSpinnerEl: false,
                    selector: "#" + selector,
                    collapsed: false,
                    hasAnyDcm: true
                });
            }

            getActionDashboardModuleViewConfig() {
                return {
                    EntitySchemaName: this.entitySchemaName,
                    PrimaryColumnValue: this.primaryColumnValue,
                    Id: this.primaryColumnValue,
                    PrimaryDisplayColumnValue: this.primaryDisplayColumnValue,
                    Operation: this.operation,
                    AllowedActions: this.allowedActions
                }
            }

            getMessages() {
                const messages = super.getMessages();
                return Object.assign(messages, {
                    "GetOperation": {
                        mode: Terrasoft.MessageMode.PTP,
                        direction: Terrasoft.MessageDirectionType.PUBLISH
                    }
                });
            }

            loadActionDashboardModule() {
                var viewConfig = this.getActionDashboardModuleViewConfig();
                this._moduleId = this.sandbox.loadModule("BaseSchemaModuleV2", {
                    id: this._moduleId,
                    renderTo: this._renderTo,
                    instanceConfig: {
                        schemaName: "ActionDashboardComponentPage",
                        isSchemaConfigInitialized: true,
                        useHistoryState: false,
                        showMask: true,
                        parameters: {
                            viewModelConfig: viewConfig
                        },
                    }
                }, this);
            }

            disconnectedCallback() {
                this.sandbox?.unloadModule(this._moduleId, this._renderTo);
                super.disconnectedCallback();
            }
        }

    customElements.define('usr-action-dashboard-7x', CourseManagementActionsDashboard);

        sdk.registerViewElement({
            type: 'usr.ActionDashboard',
            selector: 'usr-action-dashboard',
        });

    return CourseManagementActionsDashboard;
    });