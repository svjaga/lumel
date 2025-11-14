import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Input from './component/Input'
// import Inputx from './component/Input'
// import Input from './component/Input'
// import Button fr om './component/Button'
// import { tableData } from './utilits/tabeData'

function App() {
  const [count, setCount] = useState(0)
  const [columnNameList, setColumnNameList] = useState([
    {
      id: 1,
      name: 'lable'
    },
    {
      id: 2,
      name: 'value'
    },
    {
      id: 3,
      name: 'input'
    },
    {
      id: 4,
      name: 'Allocation %'
    },
    {
      id: 5,
      name: 'Allocation val'
    },
    {
      id: 6,
      name: 'Variance  % '
    },

  ]);
  const [tableData, setTableData] = useState({
    "rows": [
      {
        "id": "electronics",
        "label": "Electronics",
        inputValue: null,
        "value": 1400, //this value needs to be calculated from the children values (800+700)
        "children": [
          {
            "id": "phones",
            "label": "Phones",
            "value": 800,
            inputValue: null
          },
          {
            "id": "laptops",
            "label": "Laptops",
            "value": 700,
            inputValue: null
          }
        ]
      },
      {
        "id": "furniture",
        "label": "Furniture",
        inputValue: null,
        "value": 1000, //this need to be calculated from the children values (300+700)
        "children": [
          {
            "id": "tables",
            "label": "Tables",
            "value": 300,
            inputValue: null
          },
          {
            "id": "chairs",
            "label": "Chairs",
            "value": 700,
            inputValue: null
          }
        ]
      }
    ]
  })


  useEffect(() => {
    console.log("tableData", tableData);

  }, [tableData])


  return (
    <table>

      <th>
        <tr> {columnNameList.map((value, index) =>
          <td style={{ width: '15%' }} key={index}>{value.name}</td>
        )}</tr>

      </th>
      <tbody>
        {tableData?.rows?.map((item, index) =>
          <tr style={{ flexDirection: 'row', display: 'flex' }}>
            <div style={{ flexDirection: 'column', display: 'flex', }}>
              <>
                <td>{item?.label}</td>
                {item?.children?.map((item, index) =>
                  <>
                    <td>{`__ ${item?.label}`}</td>
                  </>
                )}
              </>

            </div>
            <div style={{ flexDirection: 'column', display: 'flex', }}>
              <>
                <td>{item?.value}</td>
                {item?.children?.map((childItem, index) =>
                  <>
                    <td>{`${childItem?.value}`}</td>
                  </>
                )}
              </>

            </div>

            <div style={{ flexDirection: 'column', display: 'flex', }}>
              <>
                <input onChange={(e) => {
                  const tempDATA = tableData;
                  const updateVal = [];
                  tempDATA.rows?.forEach(element => {
                    if (element?.id === item?.id) {
                      updateVal.push({ ...element, inputValue: e.target.value });
                    } else {
                      updateVal.push(element);
                    }
                  });

                  setTableData({ rows: updateVal });
                }} type='number' placeholder='text'></input>

                {item?.children?.map((child, index) =>
                  <>
                    <input onChange={(e) => {
                       const tempDATA = tableData.rows;
                         const res = tempDATA.map((data) => {
                              data.children.map((cild) => {
                                let upate = {};
                                if (cild?.id == child.id) {
                                  
                                  upate = { ...cild, inputValue: e.target.value };
                                  console.log("upate",upate);
                                  
                                } else {
                                  upate = { ...cild }
                                }
                                console.log("data",data);
                                
                                return {
                                  ...data,
                                  // ...upate
                                }
                              })
                            })
                            console.log("res",res);
                            
                      // setTableData({rows:updateVal});
                    }} type='number' placeholder='text'></input>
                  </>
                )}
              </>

            </div>

            <div style={{ flexDirection: 'column', display: 'flex', }}>
              <>
                <button>{'button1'}</button>
                {item?.children?.map((item, index) =>
                  <>
                    <td><button>{`button1`}</button></td>
                  </>
                )}
              </>

            </div>


            <div style={{ flexDirection: 'column', display: 'flex', }}>
              <>
                <button>{'button2'}</button>
                {item?.children?.map((item, index) =>
                  <>
                    <td><button>{`button2`}</button></td>
                  </>
                )}
              </>

            </div>

          </tr>
        )}
      </tbody>


    </table>
  )
}

export default App
