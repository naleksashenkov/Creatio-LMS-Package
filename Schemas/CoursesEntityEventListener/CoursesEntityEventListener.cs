namespace Terrasoft.Configuration.LMS
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "Course")]
    public class DocuSignCaseFileEntityEventListener : BaseEntityEventListener
    {
        public override void OnUpdating(object sender, EntityBeforeEventArgs e)
        {
            base.OnUpdating(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            if (entity.GetTypedOldColumnValue<Guid>("CaseStartId") == LMSConstantsCs.CaseStartConditionCourseIds.CreateCourse 
                && entity.GetTypedColumnValue<Guid>("CaseStartId") == LMSConstantsCs.CaseStartConditionCourseIds.CourseCompletion)
                entity.SetColumnValue("StatusId", LMSConstantsCs.CourseStatusIds.Registration);
            
            else if (entity.GetTypedOldColumnValue<Guid>("CaseStartId") == LMSConstantsCs.CaseStartConditionCourseIds.CourseCompletion 
                    && entity.GetTypedColumnValue<Guid>("CaseStartId") == LMSConstantsCs.CaseStartConditionCourseIds.CreateCourse)
                entity.SetColumnValue("StatusId", LMSConstantsCs.CourseStatusIds.NewCourse);

            entity.UpdateInDB();
        }
	}
}