(function($) {
    $(document).ready(function() {

        var getVisibleTrackHeader = function() {
            return $('.schedule-panel:visible .track-header').first();
        };

        var scheduleTabs = $('.schedule-tabs-wrapper');
        var scheduleTabsPlaceholder = $('.schedule-tabs-placeholder');

        var resetScheduleTabsPosition = function() {
            scheduleTabs.removeClass('is-fixed is-anchored').css({
                top: '',
                left: '',
                width: ''
            });
            scheduleTabsPlaceholder.removeClass('is-active').css('height', '');
        };

        var updateScheduleTabsPosition = function() {
            var schedule = $('#schedule');
            var scheduleContent = schedule.find('.content-wrapper');
            if (!schedule.length || !scheduleTabs.length || !scheduleTabsPlaceholder.length) {
                return;
            }

            var scrollTop = $(window).scrollTop();
            var headerOffset = $('#top-header').outerHeight() || 0;
            var tabsHeight = scheduleTabs.outerHeight(true);
            var tabsNaturalTop = scheduleTabsPlaceholder.hasClass('is-active') ? scheduleTabsPlaceholder.offset().top : scheduleTabs.offset().top;
            var scheduleTop = schedule.offset().top;
            var scheduleBottom = scheduleTop + schedule.outerHeight();

            if (scrollTop + headerOffset <= tabsNaturalTop) {
                resetScheduleTabsPosition();
                return;
            }

            scheduleTabsPlaceholder.addClass('is-active').height(tabsHeight);

            if (scrollTop + headerOffset + tabsHeight >= scheduleBottom) {
                scheduleTabs.removeClass('is-fixed').addClass('is-anchored').css({
                    top: scheduleBottom - scheduleContent.offset().top - tabsHeight,
                    left: scheduleTabsPlaceholder.offset().left - scheduleContent.offset().left,
                    width: scheduleTabsPlaceholder.outerWidth()
                });
                return;
            }

            scheduleTabs.removeClass('is-anchored').addClass('is-fixed').css({
                top: headerOffset,
                left: scheduleTabsPlaceholder.offset().left - $(window).scrollLeft(),
                width: scheduleTabsPlaceholder.outerWidth()
            });
        };

        var setActiveSchedulePanel = function(panelId, shouldFocus) {
            var targetPanel = $('#' + panelId);
            var targetTab = $('.schedule-tab[data-schedule-target="' + panelId + '"]');
            if (!targetPanel.length || !targetTab.length) {
                return;
            }

            $('.schedule-tab').removeClass('is-active').attr('aria-selected', 'false').attr('tabindex', '-1');
            $('.schedule-panel').removeClass('is-active').attr('hidden', true);

            targetTab.addClass('is-active').attr('aria-selected', 'true').removeAttr('tabindex');
            targetPanel.addClass('is-active').removeAttr('hidden');

            $(document.body).trigger('sticky_kit:recalc');
            updateScheduleTabsPosition();

            if (shouldFocus) {
                targetTab.focus();
            }
        };

        var openSchedulePanelForHash = function(hash) {
            var target = $(hash);
            if (!target.length) {
                return;
            }

            var targetPanel = target.closest('.schedule-panel');
            if (targetPanel.length) {
                setActiveSchedulePanel(targetPanel.attr('id'));
            }
        };

        $('.schedule-tab').each(function(index) {
            if (!$(this).hasClass('is-active')) {
                $(this).attr('tabindex', '-1');
            }
        });

        $('.schedule-tab').click(function() {
            setActiveSchedulePanel($(this).data('scheduleTarget'));
        });

        $('.schedule-tab').keydown(function(event) {
            var tabs = $('.schedule-tab');
            var currentIndex = tabs.index(this);
            var nextIndex;

            if (event.which === 37 || event.which === 38) {
                nextIndex = currentIndex === 0 ? tabs.length - 1 : currentIndex - 1;
            } else if (event.which === 39 || event.which === 40) {
                nextIndex = currentIndex === tabs.length - 1 ? 0 : currentIndex + 1;
            } else if (event.which === 36) {
                nextIndex = 0;
            } else if (event.which === 35) {
                nextIndex = tabs.length - 1;
            } else {
                return;
            }

            event.preventDefault();
            setActiveSchedulePanel($(tabs[nextIndex]).data('scheduleTarget'), true);
        });

        if ($(window).width() > 1500) {
            $('.effect-wrapper').addClass('col-lg-3');
        }
        if ($(window).width() < 768) {
            $('.animated').removeClass('animated').removeClass('hiding');
            $('.stat span').removeClass('timer');
            $('.timeslot-label').addClass('stick-label');
        }
        if ($(window).height() < 512) {
            $('#bottom-navlinks').removeClass('bottom-navlinks').addClass('bottom-navlinks-small');
        }
        if ($(window).scrollTop() >= 100) {
            $('#top-header').addClass('after-scroll');
            $('#logo-header .logo').removeClass('logo-white').addClass('logo-light');
        }

        $(window).scroll(function() {
            var scroll = $(this).scrollTop();
            var header = $('#top-header');
            var logo = $('#logo-header .logo');
            var buyButton = $('.right-nav-button');
            var visibleTrackHeader = getVisibleTrackHeader();
            var topOffset = header.height() + (visibleTrackHeader.length ? visibleTrackHeader.height() : 0);

            if (scroll >= 100) {
                header.addClass('after-scroll');
                logo.removeClass('logo-white').addClass('logo-light');
            } else {
                header.removeClass('after-scroll');
                logo.removeClass('logo-light').addClass('logo-white');
            }
            updateScheduleTabsPosition();

            if (scroll >= $('.top-section').height() && $(window).width() > 767) {
                buyButton.removeClass('right-nav-button-hidden');
            } else if (scroll < $('.top-section').height() && $(window).width() > 767){
                buyButton.addClass('right-nav-button-hidden');
            }

            $('.slot').each(function() {
                var currentPosition = $(this).offset().top - scroll;
                var offsetActivator = topOffset + $(this).find('.slot-title').height();
                if (currentPosition <= offsetActivator && currentPosition >= 0) {
                    $('.track-header.sticky').find('.slot-detail').html($(this).data('slotDetail'));
                }
            });
        });

        $(window).resize(function() {
            if ($(window).width() > 1500) {
                $('.effect-wrapper').addClass('col-lg-3');
            } else {
                $('.effect-wrapper').removeClass('col-lg-3');
            }
            if ($(window).width() < 768) {
                $('.same-height').css('height', '100%');
                $('.timeslot-label').addClass('stick-label');
            } else {
                $('.timeslot-label').removeClass('stick-label');
                if (container.hasClass('st-menu-open')) {
                    container.removeClass('st-menu-open');
                    $('body').css('overflow', 'auto');
                }
                equalheight('.same-height');
            }
            if ($(window).height() < 512) {
                $('.st-menu').addClass('scrollable');
                $('#bottom-navlinks').removeClass('bottom-navlinks').addClass('bottom-navlinks-small');
            } else {
                $('.st-menu').removeClass('scrollable');
                $('#bottom-navlinks').removeClass('bottom-navlinks-small').addClass('bottom-navlinks');
            }
            updateScheduleTabsPosition();
        });

        $(function() {
            $('a[href*=#]:not([href=#])').click(function() {
                if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
                    var target = $(this.hash);
                    target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
                    if (target.length) {
                        $('html,body').animate({
                            scrollTop: target.offset().top
                        }, 1000);
                        return false;
                    }
                }
            });
        });
        $(function() {
            $('a[href=#]').click(function() {
                event.preventDefault();
            });
        });
        $(function() {
            if (window.location.hash) {
                openSchedulePanelForHash(window.location.hash);
                var hash = window.location.hash;
                $(hash).click();
            }
        });

        $(function() {
            var appear, delay, i, offset, _i, _len, _ref;
            _ref = $(".appear-animation");
            for (_i = 0, _len = _ref.length; _i < _len; _i++) {
                i = _ref[_i];
                offset = i.offsetLeft + i.offsetTop;
                delay = offset / 1000;
                $(i).css('transition-delay', '' + (delay * 0.47) + 's');
                $(i).css('transition-duration', '' + 0.2 + 's');
            }
        });
        $('.appear-animation-trigger').appear(function() {
            setTimeout(function() {
                $('.appear-animation-trigger').parent('div').find('.appear-animation').addClass('visible');
            }, 1000);
        });

        $('.animated').appear(function() {
            var element = $(this);
            var animation = element.data('animation');
            var animationDelay = element.data('delay');
            if (animationDelay) {
                setTimeout(function() {
                    element.addClass(animation + " visible");
                    element.removeClass('hiding');
                    if (element.hasClass('counter')) {
                        element.find('.timer').countTo();
                    }
                }, animationDelay);
            } else {
                element.addClass(animation + " visible");
                element.removeClass('hiding');
                if (element.hasClass('counter')) {
                    element.find('.timer').countTo();
                }
            }
        }, {
            accY: -150
        });

        equalheight = function(container) {
            var currentTallest = 0,
                currentRowStart = 0,
                rowDivs = new Array(),
                $el,
                topPosition = 0;
            $(container).each(function() {
                $el = $(this);
                $($el).height('auto')
                topPostion = $el.position().top;
                if (currentRowStart != topPostion) {
                    for (currentDiv = 0; currentDiv < rowDivs.length; currentDiv++) {
                        rowDivs[currentDiv].height(currentTallest);
                    }
                    rowDivs.length = 0; // empty the array
                    currentRowStart = topPostion;
                    currentTallest = $el.height();
                    rowDivs.push($el);
                } else {
                    rowDivs.push($el);
                    currentTallest = (currentTallest < $el.height()) ? ($el.height()) : (currentTallest);
                }
                for (currentDiv = 0; currentDiv < rowDivs.length; currentDiv++) {
                    rowDivs[currentDiv].height(currentTallest);
                }
            });
        }


        //Side menu
        var container = $('.st-container');
        var menuTrigger = $('#menu-trigger');
        function setMenuOpen(open) {
            container.toggleClass('st-menu-open', open);
            menuTrigger.attr({
                'aria-expanded': open ? 'true' : 'false',
                'aria-label': open ? 'Close menu' : 'Open menu'
            });
        }
        menuTrigger.click(function(event) {
            event.stopPropagation();
            setMenuOpen(!container.hasClass('st-menu-open'));
        });
        menuTrigger.keydown(function(event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                event.stopPropagation();
                setMenuOpen(!container.hasClass('st-menu-open'));
            }
        });
        $(document).keydown(function(event) {
            if (event.key === 'Escape' && container.hasClass('st-menu-open')) {
                setMenuOpen(false);
                menuTrigger.focus();
            }
        });
        $('.st-pusher').click(function() {
            if (container.hasClass('st-menu-open')) {
                setMenuOpen(false);
            }
        });

        $('.track-header').each(function() {
            var slot = $(this).closest('.schedule-table').find('.slot').first();
            var scheduleFirstSlotText;
            while (scheduleFirstSlotText === undefined) {
                scheduleFirstSlotText = slot.data('slotDetail');
                slot = slot.next();
            }
            $(this).find('.slot-detail').html(scheduleFirstSlotText);
        });

        $('#post-section .post-body p').each(function() {
            if ($(this).find('.feature-image').length) {
                var url = $(this).find('.feature-image').prop('src');
                $('#top-section').css('background-image', 'url(' + url + ')').addClass('enable-overlay');
            }
        });

        $('.slider').each(function() {
            $(this).find('.slider-item').first().addClass('slider-current-item').removeClass('hidden');
            if ($(this).find('.slider-item').length > 1) {
                $(this).closest('.speaker-item').find('.slider-next-item').removeClass('hidden');
            }
        });
        $('.slider-next-item').click(function() {
            var slider = $(this).closest('div');
            var elem = slider.find('.slider-current-item').next();
            if (elem.length) {
                elem.addClass('slider-current-item').removeClass('hidden');
                slider.find('.slider-current-item').first().removeClass('slider-current-item').addClass('hidden');
            } else {
                slider.find('.slider-item').first().addClass('slider-current-item').removeClass('hidden');
                slider.find('.slider-current-item').last().removeClass('slider-current-item').addClass('hidden');
            }
        });
        $('.modal').on('hidden.bs.modal', function () {
            var iframe = $(this).find('iframe');
            iframe.attr('src', iframe.attr('src'));
        });
        $('.slot').click(function() {
            location.hash = $(this).attr('id');
        });

        // jQuery 3 removed .load(); also, ready runs asynchronously, so the window
        // may already have loaded by the time we get here.
        var onWindowLoad = function() {
            $('#st-container').removeClass('disable-scrolling');
            $('#loading-animation').fadeOut();
            $('#preloader').delay(350).fadeOut(800);
            equalheight('.same-height');
            updateScheduleTabsPosition();
        };
        if (document.readyState === 'complete') {
            onWindowLoad();
        } else {
            $(window).on('load', onWindowLoad);
        }
    });

})(jQuery);
