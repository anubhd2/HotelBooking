const config={
    cognito:{
        identityPoolId:"ap-south-1_O9sYH236m", // put your AWS Cognito Identity Pool ID here
        cognitoDomain:"ap-south-1o9syh236m.auth.ap-south-1.amazoncognito.com", // put your AWS Cognito domain here. The value is in AWS Console, under AWS Cognito -> Domains.
        appId:"1vc12b7f49m9j8ddt4c3p07emu" // Create a Client App (Application) in AWS Cognito (under User Pool) and put its ID here.
    }
}

var cognitoApp={
    auth:{},
    Init: function()
    {

        var authData = {
            ClientId : config.cognito.appId,
            AppWebDomain : config.cognito.cognitoDomain,
            TokenScopesArray : ['email', 'openid','profile'],
            RedirectUriSignIn : 'http://localhost:5500/hotel/',
            RedirectUriSignOut : 'http://localhost:5500/hotel/',
            UserPoolId : config.cognito.identityPoolId, 
            AdvancedSecurityDataCollectionFlag : false,
                Storage: null
        };

        cognitoApp.auth = new AmazonCognitoIdentity.CognitoAuth(authData);
        cognitoApp.auth.userhandler = {
            onSuccess: function(result) {
              
            },
            onFailure: function(err) {
            }
        };
        cognitoApp.auth.getSession();
    }
}
