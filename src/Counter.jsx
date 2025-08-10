import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "./Redux/Actions";





function Counter() {


    let myCount = useSelector((state) => state.count);

    const dispatch = useDispatch();

    function addCount() {
        dispatch(increment());

    }
    function subCount() {
        dispatch(decrement());
    }
    function resetCount() {
        dispatch(reset());
    }


    return (
        <>
            <section className="m-5 p-5 bg-info-subtle rounded border border-primary w-50 mx-auto text-center ">
                <div className="m-5 p-5 bg-warning-subtle rounded border border-primary ">
                    <p className="fs-3 mt-2">Count</p>
                    <p className="fs-3">{myCount}</p>
                </div>
                <div className="m-5">
                    <button onClick={addCount} className="btn btn-success mx-3">Increment</button>
                    <button onClick={resetCount} className="btn btn-warning">Reset</button>
                    <button onClick={subCount} className="btn btn-danger mx-3">Decrement</button>
                </div>
            </section>
        </>
    );
}
export default Counter;










