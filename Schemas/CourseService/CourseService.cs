namespace Terrasoft.Configuration.LMS
{
    using System;
    using System.Collections.Generic;
    using System.ServiceModel;
    using System.ServiceModel.Activation;
    using System.ServiceModel.Web;
    using Terrasoft.Core;
    using Terrasoft.Web.Common;
    using Terrasoft.Core.Configuration;
    using Terrasoft.Core.Entities;
    using Terrasoft.Common;
    using System.Linq;

    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class CourseService : BaseService
    {
        private readonly UserConnection _systemUserConnection;

        public CourseService()
        {
            _systemUserConnection = UserConnection.AppConnection.SystemUserConnection;
        }

        [OperationContract]
        [WebInvoke(Method = "GET", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped, ResponseFormat = WebMessageFormat.Json)]
        public void StartCourseForTheAudience(Guid courseId)
        {
            try
            {
                CreateMyCourseRecordsForTheAudience(
                    GetCurrentEntityCollection("MyCourses", "Course", courseId),
                    GetCurrentEntityCollection("CourseAudience", "Course", courseId),
                    courseId);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        private void CreateMyCourseRecordsForTheAudience(
            EntityCollection existsCollection, 
            EntityCollection newCollection, 
            Guid courseId)
        {
            newCollection.ForEach(element =>
            {
                if (existsCollection.FirstOrDefault(myCourse =>
                myCourse.GetTypedColumnValue<Guid>("CourseId") == element.GetTypedColumnValue<Guid>("CourseId") &&
                myCourse.GetTypedColumnValue<Guid>("ContactId") == element.GetTypedColumnValue<Guid>("StudiId")) == null)
                {
                    var myCourseEntity = UserConnection
                        .EntitySchemaManager
                        .GetInstanceByName("MyCourses")
                        .CreateEntity(_systemUserConnection);

                    myCourseEntity.SetDefColumnValues();

                    myCourseEntity.SetColumnValue("CourseId", courseId);
                    myCourseEntity.SetColumnValue("ContactId", element.GetTypedColumnValue<Guid>("StudiId"));
                    myCourseEntity.SetColumnValue("Name",
                        GetNameValueFromSchema("Contact", element.GetTypedColumnValue<Guid>("StudiId"), "Name") + ": " 
                        + GetNameValueFromSchema("Course", element.GetTypedColumnValue<Guid>("CourseId"), "Name"));

                    myCourseEntity.Save();

                    CreateModuleInCourseRecordsForMyCourse(myCourseEntity.GetTypedColumnValue<Guid>("Id"), courseId);
                }
            });
        }

        private void CreateModuleInCourseRecordsForMyCourse(Guid myCourseId, Guid courseId)
        {
            var myCourseModules = new EntityCollection(UserConnection, "MyCourseModule");
            var myCourseEntity = UserConnection
                        .EntitySchemaManager
                        .GetInstanceByName("MyCourses")
                        .CreateEntity(_systemUserConnection);

            var modulesOfCourseCollection = GetCurrentEntityCollection("ModuleOfCourse", "Course", courseId);

            if (modulesOfCourseCollection.Count > 0)
            {
                modulesOfCourseCollection.ForEach(module =>
                {
                    var myCourseModuleEntity = UserConnection
                            .EntitySchemaManager
                            .GetInstanceByName("MyCourseModule")
                            .CreateEntity(_systemUserConnection);

                    myCourseModuleEntity.SetDefColumnValues();

                    myCourseModuleEntity.SetColumnValue("ModuleId", module.GetTypedColumnValue<Guid>("ModuleId"));
                    myCourseModuleEntity.SetColumnValue("MyCourseId", myCourseId);

                    myCourseModuleEntity.Save();

                    myCourseModules.Add(myCourseModuleEntity);
                });
            }

            myCourseModules.First().SetColumnValue("IsActive", true);
            myCourseModules.First().Save();

            if (myCourseEntity.FetchFromDB(myCourseId))
            {
                myCourseEntity.SetColumnValue("CurrentModuleId", myCourseModules.First().GetTypedColumnValue<Guid>("ModuleId"));
                myCourseEntity.Save();
            }
        }

        private string GetNameValueFromSchema(string schemaName, Guid recordId, string requestFieldName)
        {
            var entity = UserConnection.EntitySchemaManager.GetInstanceByName(schemaName).CreateEntity(_systemUserConnection);

            return entity.FetchFromDB(recordId) 
                ? entity.GetTypedColumnValue<string>(requestFieldName)
                : string.Empty;
        }

        private EntityCollection GetCurrentEntityCollection(string schemaName, string filterColumnName, Guid filterParameter)
        {
            var entityCollectionESQ = new EntitySchemaQuery(_systemUserConnection.EntitySchemaManager, schemaName);

            entityCollectionESQ.AddAllSchemaColumns();

            entityCollectionESQ.Filters.Add(entityCollectionESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                filterColumnName,
                filterParameter));

            return entityCollectionESQ.GetEntityCollection(_systemUserConnection);
        }
    }
}