"use client"
import Image from "next/image"

export default function Hobby(){

    let projectDate = {
        "1":{
            "name":"早餐店",
            "imageUrl":"/F2Ar_fKaUAE4Xq0.png"
        },
        "2":{
            "name":"火鍋店",
            "imageUrl":"cat.jpg"
        },
    };
    

    return (
        <>
        <div className = "bg-white h-full w-full p-3">
        <div className = "text-[32px] font-bold">程式專案</div>
        <div className = "text-[16px] text-gray-600">這裡收錄我的程式學習過程</div>

        <div className = "grid grid-cols-3 gap-4 m-[26px]">

            <div className = {`bg-amber-50 rounded-2xl h-full flex justify-center items-center row-span-2 bg-[url(${projectDeta["1"]["imageUrl"]})] bg-center bg-cover rerative overflow-hidden`}>
           
            style=

            <div className = "text-white bg-black/15 w-full h-[80px] flex justify-center items -enter backdrop-blur-sm absolute bottom-0">
             
                {projectDate = ["1"] ["name"]}
            </div>

        <div className = "text-red-500 text-4xl absolute left-1/2 top-1/2 -translate--1/2">中心點</div>

        </div>

        <div className = "grid grid-cols-3 gap-4">
            <div className = "bg-amber-50 rounded-2xl h-40 flex justify items-center row-span-2">專案二</div>
            <div className = "bg-amber-50 rounded-2xl h-full flex justify items-center row-span-2">專案三</div>
            <div className = "bg-amber-50 rounded-2xl h-full flex justify items-center row-span-2">專案四</div>
            <div className = "bg-amber-50 rounded-2xl h-full flex justify items-center row-span-2">專案五</div>
            <div className = "bg-amber-50 rounded-2xl h-full flex justify items-center row-span-2">專案六</div>
            <div className = "bg-amber-50 rounded-2xl h-full flex justify items-center row-span-2">專案七</div>
            <div className = "bg-amber-50 rounded-2xl h-full flex justify items-center row-span-2">專案八</div>
            <div className = "bg-amber-50 rounded-2xl h-full flex justify items-center row-span-2">專案九</div>
        </div>        
        </div>
        </>

    )




}