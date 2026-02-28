function Css(){
    const isactive = true;
    return (
        <>
        <style>{`
            body {
                margin: 0;
                padding: 0;
                font-family: 'Arial', sans-serif;
            }
            .Para {
                color: #333;
                font-size: 18px;
                line-height: 1.6;
                margin: 20px;
                padding: 10px;
                background-color: #f9f9f9;
                border: 1px solid #ddd;
                border-radius: 5px;
            }
        `}</style>
        <p className="Para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam repellat eos libero explicabo praesentium ipsam aliquam aut dicta repellendus ipsum esse,
             corporis deleniti nostrum excepturi nulla, modi enim! Numquam, id?</p>
        <h1 style={{color: "brown"}}>Sidharth</h1>
             <h1 style={{ color: "blue", fontSize: "30px" }}>
      Hello Sid
    </h1>
    <p style={{ color: "red" }}>Hello</p>
    <h1 style={{color: isactive ? "green":"red"}}>status</h1>
    </>
    );

}
export default Css;