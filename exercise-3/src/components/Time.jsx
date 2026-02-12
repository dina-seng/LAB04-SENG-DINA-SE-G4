function Time() {
    let date = new Date().toLocaleTimeString() 
    //I change from toLocaleString -> toLocalTimeString usage is i want to get only time.... 
    return(
        <h2>
            {date} 
        </h2>
    );
}

export default Time;