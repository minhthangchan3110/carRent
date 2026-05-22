import React from 'react'
import searchIcon from '../assets/images/search-normal.png'
import filterIcon from '../assets/images/filter.png'
import likeIcon from '../assets/images/heart.png'
import notiIcon from '../assets/images/notification.png'
import settingIcon from '../assets/images/setting-2.png'
import avatar from '../assets/images/Image.png'
export default function Header() {
    const icon_nav = [{ name: likeIcon }, { name: notiIcon }, { name: settingIcon }]
    return (
        <header>
            <div className='w-full h-[124px] flex justify-between px-[60px] items-center bg-white shadow-xs'>
                <div className='flex items-center gap-32'>
                    <p className='text-2xl font-bold text-blue-500'>MORRENT</p>
                    <div className='w-[492px] h-[44px] border rounded-full flex justify-between px-4 items-center border-gray-200'>
                        <div className='flex gap-6'>
                            <img src={searchIcon} alt="" className='icon_default' />
                            <input type="text" placeholder='Search something here' className='outline-none' />
                        </div>
                        <img src={filterIcon} alt="" className='icon_default' />
                    </div>
                </div>
                <div className='flex gap-4'>
                    {icon_nav.map((icon, index) => (
                        <div className='p-2 border rounded-full border-gray-200'>
                            <img key={index} src={icon.name} className='icon_default' alt="" />
                        </div>
                    ))}
                    <img src={avatar} alt="" />
                </div>
            </div>
        </header>
    )
}
