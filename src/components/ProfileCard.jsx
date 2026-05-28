const ProfileCard = ({cardImg, name, regNo, department, faculty}) =>{
    return(
        <div className="card shadow-md w-50 p-5 rounded-lg flex flex-col items-center">
            <div className={`card-img h-[80px] w-[80px] ${cardImg} rounded-full`}>

            </div>
            <div className="card-details flex flex-col text-center mt-6">
                <h1 className='text-3xl font-semibold mb-2'>{name}</h1>
                <p className='text-neutral-400 text-[13px]'>{regNo}</p>
                <span className='text-neutral-400 text-[13px]'>{department}</span>
                <span className='text-neutral-400 text-[13px]'  >{faculty}</span>
            </div>
        </div>
    )
}

export default ProfileCard