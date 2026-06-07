const withLog = (Component) => {
    function ComponentWithLog (props)  {
        console.log('Hola desde el HOC')
        return ( <Component {...props} />)
    }
    return ComponentWithLog
}
export default withLog