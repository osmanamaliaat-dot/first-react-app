const Child = ({onClick}) => {
	return (<div>
		<button onClick={() => onClick("from child osman")}>great parent</button>
	</div>)
}

export default Child;