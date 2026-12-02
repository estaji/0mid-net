from django.utils.cache import patch_vary_headers
from django.utils.deprecation import MiddlewareMixin


class SiteThemeMiddleware(MiddlewareMixin):
    def process_view(self, request, view_func, view_args, view_kwargs):
        route = request.resolver_match
        if route.namespace != "blog" and route.view_name != "resume":
            return

        for cookie_name in ("site_theme", "theme"):
            theme = request.COOKIES.get(cookie_name)
            if theme in {"light", "dark"}:
                request.site_theme = theme
                return
        request.site_theme = "dark"

    def process_response(self, request, response):
        if hasattr(request, "site_theme"):
            patch_vary_headers(response, ("Cookie",))
        return response
