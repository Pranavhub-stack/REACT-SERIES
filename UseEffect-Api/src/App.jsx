import React from 'react'

const App = () => {

  const [file, setfile] = useState();
  
  let handleFile = (e) =>{
    let path = e.target.file[0]
    let url = URL.createObjectURL(path);

    setfile(url);

  }


  return (
    <div>
      <input onClick={handleFile} type="file" />
      <img  width= {400} src={file} alt="" />
    </div>
  )
}

export default App;

