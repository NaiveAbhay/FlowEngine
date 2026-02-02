"use client";

import { useState } from "react";

interface zap{
    "id":string,
    "userId":number,
    "actions":{
        "id" : string,
        "zapId":string,
        "sortingOrder":number,
        "type":{
            "id" : string,
            "name" : string
        }
    }[],
    "trigger": {
        type: {
            id: string;
            name: string;
            image: string;
        };
    },
    "zapRuns": any 
}

export default function ZapRow({ zap }: { zap: zap } ) {
  const [open, setOpen] = useState(false);

  const triggerName = zap.trigger?.type?.name;

  const triggerIcon = zap.trigger?.type?.image;
  console.log(zap.trigger?.type);
  const actionNames = zap.actions.map((a: any) => {return {name:a.type.name, icon:a.type.image}});
  const runCount = zap.zapRuns.length;
  const hooksBaseUrl = process.env.NEXT_PUBLIC_HOOKS_URL || "http://localhost:3001";

  return (
    <div className="border rounded-lg">
      {/* Collapsed Row */}
      <div
        className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
        onClick={() => setOpen(!open)}
      >
        <div>
          <p className="font-semibold">
            <div className="flex"> Trigger:  <img className= "w-5 mx-2"src={`${triggerIcon}`}/>   {triggerName || "Untitled Zap"}</div>
          </p>

          <div className="flex gap-2 text-sm text-gray-600 mt-1">
            <div className="flex"><img className= "w-5 mr-2"src={`${triggerIcon}`}/>    {triggerName}</div>
            
            {actionNames.map((a: object, i: number) => (
              <div key={i} className="flex"> →   <img className= "w-5 mx-2"src={`${a.icon}`}/>    {a.name}</div>
            ))}
            {actionNames.length > 2 && <span>+{actionNames.length - 2}</span>}
          </div>
        </div>

        <div className="text-sm text-gray-500">
          Runs: {runCount}
        </div>
      </div>

      {/* Expanded Row */}
      {open && (
        <div className="border-t p-4 bg-gray-50 text-sm space-y-2">
          <p>
            <strong>Trigger:</strong> {triggerName}
          </p>

          <div>
            <strong>Actions:</strong>
            <ul className="list-disc ml-5">
              {actionNames.map((a: object, i: number) => (
              <div key={i} className="flex"> <img className= "w-5 mx-2"src={`${a.icon}`}/>    {a.name}</div>
            ))}
            </ul>
          </div>
          <p>
            <strong>WebHook URL : {hooksBaseUrl}/hooks/catch/1/{zap.id}</strong>
          </p>
          

          <p>
            <strong>Total Runs:</strong> {runCount}
          </p>
        </div>
      )}
    </div>
  );
}
