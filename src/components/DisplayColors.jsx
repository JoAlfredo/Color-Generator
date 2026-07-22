
import SingleColor from "./SingleColor";

//Show color list
const DisplayColors = ({ list }) => {
    return ( 
        <div className="colors-box">
            {
                list.map((color, index) => (
                    <SingleColor key={index} hexColor={color.hex}/>
                ))
            }
        </div>
    );
}
 
export default DisplayColors;