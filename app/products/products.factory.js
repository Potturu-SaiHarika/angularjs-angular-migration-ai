app.factory("productsFactory", function($http){

    var factory = {};

    // READ PRODUCTS
    factory.readProducts = function(){
        return wrapListResponse(
            $http.get('http://localhost:3001/api/products')
        );
    };

    // Normalize json-server response to match the existing controller expectations
    // - readProducts/searchProducts: response.data.records
    // - create/update/delete: response.data.message
    // - readOneProduct: response.data (product fields)
    function wrapListResponse(promise){
        return promise.then(function(res){
            return { data: { records: res.data } };
        });
    }

    function wrapMessageResponse(promise, defaultMessage){
        return promise.then(function(){
            return { data: { message: defaultMessage } };
        });
    }


    // CREATE PRODUCT
    factory.createProduct = function($scope){
        return wrapMessageResponse(
            $http.post('http://localhost:3001/api/products', {
                name: $scope.name,
                description: $scope.description,
                price: $scope.price
            }),
            'Product created'
        );
    };

    // READ ONE PRODUCT
    factory.readOneProduct = function(id){
        return $http.get('http://localhost:3001/api/products/' + id);
    };

    // UPDATE PRODUCT
    factory.updateProduct = function($scope){
        return wrapMessageResponse(
            $http.put('http://localhost:3001/api/products/' + $scope.id, {
                name: $scope.name,
                description: $scope.description,
                price: $scope.price
            }),
            'Product updated'
        );
    };

    // DELETE PRODUCT
    factory.deleteProduct = function(id){
        return wrapMessageResponse(
            $http.delete('http://localhost:3001/api/products/' + id),
            'Product deleted'
        );
    };

    // SEARCH (basic fallback)
    factory.searchProducts = function(keyword){
        // json-server doesn't support full text search by default.
        // Keeping behavior consistent with controller: just reload all products.
        return factory.readProducts();
    };

    return factory;
});
