function RecentActivity(){
        const activities =[
            {
                title:"Logged in Successfully",
                time:"Just now",
        },
        {
            title:"Resume not Uploaded",
            time:"Pending",
        },
        {
            title:"AI Analysis not started",
            time:"Pending",
        },

    ];

    return(
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">

      <h2 className="mb-6 text-2xl font-bold">
        Recent Activity
      </h2>
            <div className="space-y-4">
                {activities.map((activity,index)=>(
                     <div
            key={index}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 px-5 py-4"
          >

            <div>
              <p className="font-medium text-white">
                {activity.title}
              </p>

              <p className="text-sm text-slate-400">
                {activity.time}
              </p>
            </div>

            <div className="h-3 w-3 rounded-full bg-cyan-400"></div>

          </div>
                ))}
            </div>
            </div>
    )
}

export default RecentActivity;