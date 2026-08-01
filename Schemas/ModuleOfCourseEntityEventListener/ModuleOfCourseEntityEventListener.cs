 namespace Terrasoft.Configuration.LMS
{
	using System;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "ModuleOfCourse")]
    public class ContactEntityEventListener : BaseEntityEventListener
    {
        public override void OnInserting(object sender, EntityBeforeEventArgs e)
        {
            base.OnInserting(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            var courseEntity = userConnection.EntitySchemaManager.GetInstanceByName("Course").CreateEntity(userConnection);
            var moduleEntity = userConnection.EntitySchemaManager.GetInstanceByName("Module").CreateEntity(userConnection);

            if (courseEntity.FetchFromDB(entity.GetTypedColumnValue<Guid>("CourseId")) 
                && moduleEntity.FetchFromDB(entity.GetTypedColumnValue<Guid>("ModuleId")))
                entity.SetColumnValue("Title", $"{courseEntity.PrimaryDisplayColumnValue}:{moduleEntity.PrimaryDisplayColumnValue}");
        }
    }
}
