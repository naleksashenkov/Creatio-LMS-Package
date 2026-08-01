namespace Terrasoft.Configuration.LMS
{
	using System;
	using System.Collections.Generic;

    public static class LMSConstantsCs
    {
        public static class CaseStartConditionCourseIds
        {
            public static readonly Guid CourseCompletion = new Guid("6e8ca8ea-f608-4556-982d-78cb633b1b43".ToUpper());
            public static readonly Guid CreateCourse = new Guid("c4650ffc-8037-4fe8-840c-86d0bccffc8a".ToUpper());
        }

        public static class CourseStatusIds
        {

            public static readonly Guid Draft = new Guid("46b9fd0f-b802-4fe3-a1f6-ad7a6c7ac0c8".ToUpper());
            public static readonly Guid Launched = new Guid("96347a7a-c94c-4268-b660-d61a7d18f7b5".ToUpper());
            public static readonly Guid NewCourse = new Guid("a9683474-49f9-48a0-8451-ea55e2faaa1a".ToUpper());
            public static readonly Guid Approved = new Guid("e52cb0f9-dc8c-4de6-9162-5e82c74b919c".ToUpper());
            public static readonly Guid Registration = new Guid("f2402111-9875-435d-89bd-6fc4156c6d24".ToUpper());
            public static readonly Guid CourseStarted = new Guid("6eacfaaa-dfdf-4ede-b910-7e814566d1d4".ToUpper());
            public static readonly Guid Completed = new Guid("0de9eaac-992c-4931-a165-fb81a02b1b25".ToUpper());
            public static readonly Guid Checked = new Guid("5c5b9403-509f-4e3d-8bff-444919bc21ac".ToUpper());
        }
    }
}